"use client";

import { useBasketStore } from "@/store/UserBasketStore";
import { useUserStore } from "@/store/UserStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Store, Trash2 } from "lucide-react";
import { Product } from "@/types/product";
import {
  RemoveProductFromBasketHandler,
  SubmitOrderHandler,
} from "@/requests/ProductsRequest";
import EmptyCartImg from "@/public/Empty-Cart-1--Streamline-Brooklyn.png";
import Image from "next/image";
import toast from "react-hot-toast";

const Landing = () => {
  const { accessToken } = useUserStore();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!accessToken) {
      router.push("/auth");
    }
  }, [accessToken, router]);

  const { items, removeFromBasket, clearBasket } = useBasketStore();
  let finalPrice = 0;

  const removeItemFromBasketHandler = async (product: Product) => {
    removeFromBasket(product);
    RemoveProductFromBasketHandler(accessToken!, product.id.toString());
  };

  const submitOrderHandler = async () => {
    if (!accessToken) {
      router.push("/auth");
      return;
    }

    setIsSubmitting(true);
    try {
      await SubmitOrderHandler(accessToken);
      clearBasket();
      toast.success("سفارش با موفقیت ثبت شد");
      router.push("/profile");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "ثبت سفارش با خطا مواجه شد",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length == 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-5">
        <Image src={EmptyCartImg} alt="empty-cart-image" />
        <h6 className="text-2xl font-medium">
          هنوز محصولی به سبد خرید خود اضافه نکرده اید.!
        </h6>
        <Button
          className="text-lg font-medium"
          size={"lg"}
          onClick={() => router.push("/products")}
        >
          دیدن محصولات فروشگاه <Store size={20} />
        </Button>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[600px]">
      <div className="flex items-center justify-between gap-5">
        <h6 className="text-2xl font-medium">سبد خرید</h6>
        <h6 className="text-lg font-medium">تعداد اقلام :{items.length}</h6>
      </div>
      <div className="my-5 flex w-full flex-col items-center justify-start gap-5 divide-y-2 divide-dashed divide-primary rounded-xl bg-white p-3 shadow-sm">
        {items.map((item) => {
          finalPrice += +item.product.price * item.count;

          return (
            <div
              className="relative flex w-full items-center justify-between gap-3 p-2"
              key={item.product.id}
            >
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="h-20 w-20 object-contain mix-blend-multiply p-2"
                />
              </div>
              <h6 className="line-clamp-1 text-xs font-medium md:text-base">
                {item.product.title.slice(0, 30)}
              </h6>
              <span className="font-bold text-primary">
                {item.count.toLocaleString("fa-IR") +
                  " * " +
                  (+item.product.price).toLocaleString("fa-IR")}
              </span>
              <Trash2
                onClick={() => removeItemFromBasketHandler(item.product)}
                size={18}
                className="absolute bottom-2 left-2 text-red-500"
              />
            </div>
          );
        })}
        <div className="flex w-full items-center justify-between gap-5">
          <h6 className="text-2xl font-medium text-primary">
            {finalPrice.toLocaleString("fa-IR") + " تومان"}
          </h6>
          <Button
            size={"lg"}
            className="text-lg font-medium"
            disabled={isSubmitting}
            onClick={submitOrderHandler}
          >
            {isSubmitting ? "در حال ثبت..." : "پرداخت"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Landing;
