import { supabase } from './supabase';

export const uploadMRToSupabase = async (file: File) => {
  const fileName = `엄마_Stay_With_Me_MR.mp3`;

  const { error: uploadError } = await supabase.storage
    .from('mr-files')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: true
    });

  if (uploadError) {
    console.error('Upload error:', uploadError);
    return null;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('mr-files')
    .getPublicUrl(fileName);

  const { error: insertError } = await supabase
    .from('audition_songs')
    .insert({
      title: '엄마(Stay With Me)',
      artist: 'KOKO Official',
      genre: 'Rock, Classic Rock, Blues Rock',
      file_url: publicUrl,
      duration: '2:41'
    });

  if (insertError) {
    console.error('Insert error:', insertError);
    return null;
  }

  return publicUrl;
};
