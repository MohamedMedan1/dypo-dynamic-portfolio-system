import { BadRequestException, Injectable } from '@nestjs/common';
import {
  v2 as cloudinary,
  UploadApiErrorResponse,
  UploadApiResponse,
} from 'cloudinary';

@Injectable()
export class CloudinaryService {
  async uploadImage(
    folderName: string,
    file: Express.Multer.File,
  ): Promise<UploadApiResponse> {
    if (!file) {
      throw new BadRequestException('No file provided for upload.');
    }

    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        {
          folder: `dypo/${folderName}`,
          allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        },
        (error?: UploadApiErrorResponse, result?: UploadApiResponse) => {
          if (error)
            return reject(
              new BadRequestException(`File upload failed: ${error.message}`),
            );
          if (!result)
            return reject(
              new BadRequestException(
                'No response received from cloud storage provider.',
              ),
            );
          resolve(result);
        },
      );
      upload.end(file.buffer);
    });
  }

  async removeImage(publicId: string): Promise<any> {
    if (!publicId) return;

    return new Promise((resolve, reject) => {
      cloudinary.uploader.destroy(publicId, (error, result) => {
        if (error)
          return reject(
            new BadRequestException(`File deletion failed: ${error.message}`),
          );
        if (result.result !== 'ok' && result.result !== 'not_found') {
          return reject(
            new BadRequestException(
              'Failed to delete image from cloud storage.',
            ),
          );
        }
        resolve(result);
      });
    });
  }

  extractPublicId(imageUrl: string): string | null {
    try {
      if (!imageUrl) return null;
      const parts = imageUrl.split('/');
      const uploadIndex = parts.findIndex(
        (part) => part.startsWith('v') && !isNaN(Number(part.substring(1))),
      );
      if (uploadIndex === -1) return null;
      const publicIdWithExtension = parts.slice(uploadIndex + 1).join('/');
      return publicIdWithExtension.split('.')[0];
    } catch {
      return null;
    }
  }
}
