export async function UploadFile({ file }: { file: File }) {
  // Mock upload
  console.log('Uploading file:', file.name);
  return {
    file_url: `https://example.com/uploads/${file.name}`
  };
}