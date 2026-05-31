"use client";

import { Comment } from "@/types/comment";
import { Minus, Plus, Stars, Trash2, User2 } from "lucide-react";
import React, { useRef, useState } from "react";
import CustomInput from "../ui/CustomInput";
import { Button } from "../ui/button";
import { useUserStore } from "@/store/UserStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AddCommentHandler } from "@/requests/AddComment";

const ProductComments: React.FC<{
  comments: Comment[];
  productId: number;
}> = ({ comments, productId }) => {
  const titleRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const rateRef = useRef<HTMLSelectElement>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const { accessToken } = useUserStore();
  const router = useRouter();

  const submitCommentHandler = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!accessToken) {
      toast.error("برای ثبت نظر باید در سیستم وارد شوید!");
      router.push("/auth");
      return;
    }

    const title = titleRef.current?.value.trim();
    const content = contentRef.current?.value.trim();
    const rate = Number(rateRef.current?.value);

    if (!title) {
      toast.error("عنوان نظر ضروری است.");
      return;
    }

    if (!content) {
      toast.error("متن نظر ضروری است.");
      return;
    }

    if (!rate || rate < 1 || rate > 5) {
      toast.error("امتیاز باید بین ۱ تا ۵ باشد.");
      return;
    }

    try {
      await AddCommentHandler(
        accessToken,
        productId.toString(),
        title,
        content,
        rate,
      );
      toast.success("نظر شما با موفقیت ثبت شد.");
      setErrorMessage("");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "ثبت نظر با خطا مواجه شد.",
      );
    }
  };

  return (
    <div className="flex w-full flex-col items-start justify-start gap-5">
      <form
        onSubmit={submitCommentHandler}
        className="flex w-full flex-col items-start justify-start gap-4 rounded-xl bg-white p-4 shadow-sm"
      >
        <h6 className="text-lg font-medium">ثبت نظر جدید</h6>
        <CustomInput
          label="عنوان"
          name="title"
          placeHolder="عنوان نظر خود را بنویسید"
          type="text"
          ref={titleRef}
        />
        <div className="flex w-full flex-col items-start justify-start gap-3">
          <label className="font-medium" htmlFor="content">
            متن نظر :
          </label>
          <textarea
            id="content"
            ref={contentRef}
            name="content"
            placeholder="نظر خود را درباره این محصول بنویسید"
            className="min-h-28 w-full rounded-xl border p-2 font-medium outline-none transition-colors duration-300 focus:border-primary"
          />
        </div>
        <div className="flex w-full flex-col items-start justify-start gap-3">
          <label className="font-medium" htmlFor="rate">
            امتیاز :
          </label>
          <select
            id="rate"
            ref={rateRef}
            name="rate"
            defaultValue="5"
            className="w-full rounded-xl border p-2 font-medium outline-none transition-colors duration-300 focus:border-primary"
          >
            {[5, 4, 3, 2, 1].map((rate) => (
              <option key={rate} value={rate}>
                {rate.toLocaleString("fa-IR")} ستاره
              </option>
            ))}
          </select>
        </div>
        {errorMessage && (
          <p className="font-medium text-red-500">{errorMessage}</p>
        )}
        <Button className="text-lg font-medium" size="lg" type="submit">
          ثبت نظر
        </Button>
      </form>

      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
        {comments.length !== 0 ? (
          comments.map((comment) => (
            <div
              className="flex flex-col items-start justify-start gap-3 rounded-xl bg-white p-3 shadow-sm"
              key={comment.id + comment.user_email}
            >
              <div className="flex items-center justify-start gap-3">
                <User2
                  size={20}
                  className="h-8 w-8 rounded-full bg-primary p-1 text-white"
                />
                {comment.user_email}
                <span className="flex items-center justify-start gap-2 font-bold text-primary">
                  {comment.rate.toLocaleString("fa-IR")}
                  <Stars size={18} />
                </span>
              </div>
              <h6 className="text-lg font-medium">{comment.title}</h6>
              <p>{comment.content}</p>
            </div>
          ))
        ) : (
          <span>هیچ نظری برای این محصول ثبت نشده است .!</span>
        )}
      </div>
    </div>
  );
};

export default ProductComments;
