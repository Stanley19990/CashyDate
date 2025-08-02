import { supabase } from "./supabase"

export const storageService = {
  // Upload profile image
  async uploadProfileImage(userId: string, file: File, isPrimary = false) {
    try {
      const fileExt = file.name.split(".").pop()
      const fileName = `${userId}/${Date.now()}.${fileExt}`

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("profile-images")
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("profile-images").getPublicUrl(fileName)

      // Save to database
      const { data, error } = await supabase
        .from("profile_images")
        .insert({
          user_id: userId,
          image_url: publicUrl,
          is_primary: isPrimary,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Delete profile image
  async deleteProfileImage(imageId: string, imagePath: string) {
    try {
      // Delete from storage
      const { error: storageError } = await supabase.storage.from("profile-images").remove([imagePath])

      if (storageError) throw storageError

      // Delete from database
      const { error: dbError } = await supabase.from("profile_images").delete().eq("id", imageId)

      if (dbError) throw dbError

      return { error: null }
    } catch (error: any) {
      return { error: error.message }
    }
  },

  // Get user images
  async getUserImages(userId: string) {
    try {
      const { data, error } = await supabase
        .from("profile_images")
        .select("*")
        .eq("user_id", userId)
        .order("is_primary", { ascending: false })

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },
}
