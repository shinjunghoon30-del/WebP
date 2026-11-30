function doGet() {
  const template = HtmlService.createTemplateFromFile('index');

  // 본인 사진의 Google Drive 파일 ID 입력
  const imageId = 'YOUR_IMAGE_FILE_ID';

  template.profileImageUrl = imageId === 'YOUR_IMAGE_FILE_ID'
    ? ''
    : 'https://drive.google.com/thumbnail?id=' + imageId + '&sz=w1200';

  return template.evaluate()
    .setTitle('신정훈 | Personal Portfolio')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
