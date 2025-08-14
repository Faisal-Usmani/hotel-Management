import supabase, { supabaseUrl } from "./supabase";

export async function createEditCabin({ newCabinData, id }) {
  const isImageUrl = typeof newCabinData.image === "string" && newCabinData.image.startsWith(supabaseUrl);
  const imageName = `${Date.now()}-${newCabinData.image.name || "cabin"}`.replaceAll("/", "");
  const imagePath = isImageUrl
    ? newCabinData.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  let query = supabase.from("cabins");

  // A) Create or B) Edit
  if (!id) {
    query = query.insert([{ ...newCabinData, image: imagePath }]);
  } else {
    query = query.update({ ...newCabinData, image: imagePath }).eq("id", id);
  }

  const { data, error } = await query.select().single();

  if (error) {
    console.error("Database error:", error);
    throw new Error("Cabin could not be created or updated.");
  }

  // Upload image if not already hosted
  if(isImageUrl)return data;
  if (!isImageUrl) {
    const { error: storageError } = await supabase.storage
      .from("cabin-images")
      .upload(imageName, newCabinData.image);

    if (storageError) {
      // Delete previously inserted/updated row
      await supabase.from("cabins").delete().eq("id", data.id);
      console.error("Image upload error:", storageError);
      throw new Error("Cabin image upload failed, changes rolled back.");
    }
  }

  return data;
}

export async function getCabins() {
  const { data: cabins, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded.");
  }

  return cabins;
}

export async function deleteCabin(id) {
  const { error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted.");
  }

  return null;
}
