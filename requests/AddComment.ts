"use server";

export const AddCommentHandler = async (
  accessToken: string,
  productId: string,
  title: string,
  content: string,
  rate: number,
) => {
  const response = await fetch(`${process.env.BASE_URL}comments`, {
    method: "POST",
    headers: {
      Authorization: accessToken,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: +productId,
      title,
      content,
      rate,
    }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "cant add new comment");
  }

  const { comment } = await response.json();
  return comment;
};
