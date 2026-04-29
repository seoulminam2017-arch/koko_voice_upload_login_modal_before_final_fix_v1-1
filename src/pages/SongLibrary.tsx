import { useI18n } from '../lib/i18n';

export default function SongLibrary() {
  const { t } = useI18n();

  return (
    <div className="page-placeholder">
      <h1>{t('songLibrary.title')}</h1>
      <p>{t('songLibrary.subtitle')}</p>
      <p>{t('songLibrary.waiting')}</p>
      <p>{t('songLibrary.globalUpload')}</p>
      <p>{t('songLibrary.anyWhere')}</p>
    </div>
  );
}
