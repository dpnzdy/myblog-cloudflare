import type { Language } from './site';

type MultimediaCopy = {
  heading: [string, string];
  description: string;
  imageAlt: string;
  appLink: string;
  guideLink: string;
  formatsTitle: string;
  formats: { name: string; example: string }[];
  storage: string;
  downloadLink: string;
};

export const multimediaCopy = {
  ko: {
    heading: ['모든 콘텐츠를', '하나의 문서에.'],
    description: '텍스트, 이미지, 음악, 동영상을 하나의 파일에 담으세요.',
    imageAlt: '문서와 해안 사진, 유선 이어폰',
    appLink: '멀티미디어 문서 기능 살펴보기',
    guideLink: '멀티미디어 문서 만드는 방법',
    formatsTitle: '한 문서에 담을 수 있는 콘텐츠',
    formats: [
      { name: '텍스트', example: '제목과 본문을 작성하고 사진이나 영상 옆에 설명을 덧붙이세요.' },
      { name: '이미지', example: 'PNG, JPEG, GIF로 사진이나 캡처 화면을 넣으세요.' },
      { name: '음악', example: 'MP3 음악이나 현장 녹음을 문서 안에서 재생하세요.' },
      { name: '동영상', example: '지원되는 MP4 영상을 넣어 주요 장면을 보여 주세요.' },
    ],
    storage: 'Windows에서 문서를 .adq 파일로 저장하면 삽입한 미디어도 함께 저장됩니다.',
    downloadLink: '앱 소개 및 다운로드',
  },
  en: {
    heading: ['Everything in', 'One Document.'],
    description: 'Put text, images, music, and video in a single file.',
    imageAlt: 'A project sheet, coastal photographs, and wired earbuds',
    appLink: 'Explore multimedia documents',
    guideLink: 'How to create a multimedia document',
    formatsTitle: 'What you can put in one document',
    formats: [
      { name: 'Text', example: 'Write a title and body text, and add captions next to photos or videos.' },
      { name: 'Images', example: 'Insert photos or screenshots in PNG, JPEG, or GIF format.' },
      { name: 'Music', example: 'Play MP3 music or field recordings right in the document.' },
      { name: 'Video', example: 'Insert supported MP4 videos to show key moments.' },
    ],
    storage: 'When you save a document as an .adq file on Windows, any media you inserted is saved with it.',
    downloadLink: 'About the app and downloads',
  },
  de: {
    heading: ['Alle Inhalte in', 'einem Dokument.'],
    description: 'Speichern Sie Texte, Bilder, Musik und Videos in einer einzigen Datei.',
    imageAlt: 'Ein Projektblatt, Küstenfotos und kabelgebundene Ohrhörer',
    appLink: 'Multimedia-Dokumente entdecken',
    guideLink: 'So erstellen Sie ein Multimedia-Dokument',
    formatsTitle: 'Was in ein Dokument passt',
    formats: [
      { name: 'Text', example: 'Schreiben Sie Titel und Text und ergänzen Sie Fotos oder Videos um kurze Beschreibungen.' },
      { name: 'Bilder', example: 'Fügen Sie Fotos oder Screenshots als PNG, JPEG oder GIF ein.' },
      { name: 'Musik', example: 'Spielen Sie Musik oder Tonaufnahmen im MP3-Format direkt im Dokument ab.' },
      { name: 'Videos', example: 'Fügen Sie unterstützte MP4-Videos ein, um wichtige Momente zu zeigen.' },
    ],
    storage: 'Wenn Sie ein Dokument unter Windows als .adq-Datei speichern, werden die eingefügten Medien mitgespeichert.',
    downloadLink: 'App-Infos und Download',
  },
  es: {
    heading: ['Todo en un solo', 'documento.'],
    description: 'Reúne texto, imágenes, música y vídeo en un solo archivo.',
    imageAlt: 'Una hoja de proyecto, fotos de la costa y auriculares con cable',
    appLink: 'Descubre los documentos multimedia',
    guideLink: 'Cómo crear un documento multimedia',
    formatsTitle: 'Qué puedes incluir en un documento',
    formats: [
      { name: 'Texto', example: 'Escribe el título y el cuerpo del documento. Añade descripciones junto a las fotos o los vídeos.' },
      { name: 'Imágenes', example: 'Inserta fotos o capturas de pantalla en formato PNG, JPEG o GIF.' },
      { name: 'Música', example: 'Reproduce música o grabaciones de campo en formato MP3 desde el propio documento.' },
      { name: 'Vídeo', example: 'Inserta vídeos MP4 compatibles para mostrar los momentos clave.' },
    ],
    storage: 'Al guardar el documento como archivo .adq en Windows, los archivos multimedia insertados se guardan con él.',
    downloadLink: 'Información y descarga de la app',
  },
  fr: {
    heading: ['Tout dans un', 'seul document.'],
    description: 'Réunissez du texte, des images, de la musique et des vidéos dans un seul fichier.',
    imageAlt: 'Une fiche de projet, des photos du littoral et des écouteurs filaires',
    appLink: 'Découvrir les documents multimédias',
    guideLink: 'Comment créer un document multimédia',
    formatsTitle: 'Que peut-on intégrer dans un document ?',
    formats: [
      { name: 'Texte', example: 'Rédigez un titre et un texte, puis ajoutez des légendes à côté des photos ou des vidéos.' },
      { name: 'Images', example: 'Insérez des photos ou des captures d’écran au format PNG, JPEG ou GIF.' },
      { name: 'Musique', example: 'Écoutez de la musique ou des enregistrements au format MP3 directement dans le document.' },
      { name: 'Vidéos', example: 'Insérez des vidéos MP4 compatibles pour montrer les moments clés.' },
    ],
    storage: 'Sous Windows, lorsque vous enregistrez un document au format .adq, les médias insérés sont enregistrés avec lui.',
    downloadLink: 'Présentation et téléchargement de l’application',
  },
  ja: {
    heading: ['あらゆるコンテンツを', 'ひとつの文書に。'],
    description: 'テキスト、画像、音楽、動画をひとつのファイルにまとめましょう。',
    imageAlt: 'プロジェクト資料、海岸の写真、有線イヤホン',
    appLink: 'マルチメディア文書の機能を見る',
    guideLink: 'マルチメディア文書の作り方',
    formatsTitle: 'ひとつの文書にまとめられるコンテンツ',
    formats: [
      { name: 'テキスト', example: 'タイトルと本文を書き、写真や動画のそばに説明を添えましょう。' },
      { name: '画像', example: 'PNG、JPEG、GIF形式の写真やスクリーンショットを挿入できます。' },
      { name: '音楽', example: 'MP3形式の音楽や現地で録音した音声を文書内で再生できます。' },
      { name: '動画', example: '対応するMP4動画を挿入して、重要な場面を見せましょう。' },
    ],
    storage: 'Windowsで文書を.adqファイルとして保存すると、挿入したメディアも一緒に保存されます。',
    downloadLink: 'アプリの紹介とダウンロード',
  },
} satisfies Record<Language, MultimediaCopy>;
