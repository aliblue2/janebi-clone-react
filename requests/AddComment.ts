"use server";

export const AddCommentHandler = async (
  accessToken: string,
  productId: string,
  title: string,
  content: string,
  rate: number,
) => {
  const response = await fetch(
    `${process.env.BASE_URL}comments/${productId}`,
    {
      method: "POST",
      headers: {
        Authorization: accessToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
        rate,
      }),
    },
  );

  if (!response.ok) {
    const result = await response.json();
    throw new Error(
      result.message || result.error || "cant add new comment",
    );
  }

  const { comment } = await response.json();
  return comment;
};
