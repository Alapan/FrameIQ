import { NextResponse } from "next/server";

const { GoogleAuth } = require('google-auth-library');

const auth = new GoogleAuth();

interface ApiRouteArgs {
  params: Promise<{ imageId: string }>
};

export async function GET(
  _: Request,
  { params }: ApiRouteArgs
) {
  try {
    const { imageId } = await params;

    const cloudRunUrl = process.env.NEXT_CLOUD_RUN_SERVICE_URL;

    const client = await auth.getIdTokenClient(cloudRunUrl);

    const response = await client.request({
      url: `${cloudRunUrl}/image/${encodeURIComponent(imageId)}`,
      method: 'GET',
    });

    return NextResponse.json(response.data);
  } catch (error) {
    console.log('Cloud Run request error: ', error);

    return NextResponse.json({
      status: 500,
      error: 'Failed to retrieve image: '
    })
  }
}