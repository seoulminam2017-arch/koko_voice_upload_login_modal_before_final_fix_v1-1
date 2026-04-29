import { supabase } from '../../lib/supabase';

type Props = {
  videoId: string;
  onDeleted?: () => void;
};

export default function DeleteVideoButton({ videoId, onDeleted }: Props) {
  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('삭제 시도 ID:', videoId);

    const confirmDelete = window.confirm('정말 삭제하시겠습니까?');
    if (!confirmDelete) return;

    try {
      // 1. votes 삭제
      await supabase.from('votes').delete().eq('video_id', videoId);

      // 2. videos 삭제
      const { error } = await supabase
        .from('videos')
        .delete()
        .eq('id', videoId)
        .select();

      if (error) throw error;

      alert('삭제 완료');

      // 3. 부모에게 알림 (화면 갱신)
      onDeleted?.();
    } catch (err: any) {
      console.error('삭제 에러:', err);
      alert(`삭제 실패: ${err?.message || JSON.stringify(err)}`);
    }
  };

  return (
    <button
      onClick={handleDelete}
      style={{
        position: 'fixed',
        top: '120px',
        left: '20px',
        background: 'red',
        color: 'white',
        border: '2px solid yellow',
        padding: '10px',
        borderRadius: '8px',
        zIndex: 9999,
      }}
    >
      삭제
    </button>
  );
}
