"use client";

import { Profile } from "@/types/user";
import { OrderItem } from "@/types/order";
import { Mail, Package, Stars, User2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const OrderItemsList: React.FC<{ items: OrderItem[] }> = ({ items }) => (
  <div className="flex flex-col items-start justify-start gap-3 w-full">
    {items.map((item) => (
      <div
        key={item.product.id}
        className="flex w-full items-center justify-start gap-4 border-t border-dashed border-primary/30 pt-3 first:border-0 first:pt-0"
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
          <img
            src={item.product.image}
            alt={item.product.title}
            className="h-full w-full object-contain p-2 mix-blend-multiply"
          />
        </div>
        <div className="flex flex-col items-start justify-start gap-1">
          <Link
            href={`/products/${item.product.id}`}
            className="font-medium transition-colors hover:text-primary"
          >
            {item.product.title}
          </Link>
          <span className="text-sm text-gray-600">
            تعداد: {item.count.toLocaleString("fa-IR")}
          </span>
          <span className="font-bold text-primary">
            {(+item.product.price * item.count).toLocaleString("fa-IR")} تومان
          </span>
        </div>
      </div>
    ))}
  </div>
);

const Landing: React.FC<{ profile: Profile }> = ({ profile }) => {
  const orderHistory = profile.order_history ?? [];
  const comments = profile.comments ?? [];

  return (
    <section className="flex w-full flex-col items-start justify-start gap-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-medium text-primary">
            حساب کاربری
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-start justify-start gap-4">
          <div className="flex items-center justify-start gap-3">
            <User2
              size={24}
              className="h-10 w-10 rounded-full bg-primary p-2 text-white"
            />
            <div className="flex flex-col items-start justify-start gap-1">
              <h6 className="text-xl font-medium">{profile.user.name}</h6>
              <span className="flex items-center justify-start gap-2 text-gray-600">
                <Mail size={16} />
                {profile.user.email}
              </span>
              <span className="rounded-lg bg-secondary px-2 py-1 text-sm font-medium">
                {profile.user.role === "client" ? "مشتری" : profile.user.role}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="orders" className="flex-1">
            سفارش‌ها ({orderHistory.length.toLocaleString("fa-IR")})
          </TabsTrigger>
          <TabsTrigger value="comments" className="flex-1">
            نظرات ({comments.length.toLocaleString("fa-IR")})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="mt-5">
          {orderHistory.length !== 0 ? (
            <div className="flex flex-col items-start justify-start gap-4">
              {orderHistory.map((order) => {
                const orderTotal = order.items.reduce(
                  (sum, item) => sum + +item.product.price * item.count,
                  0,
                );

                return (
                  <Card className="w-full" key={order.id}>
                    <CardContent className="flex flex-col items-start justify-start gap-4 pt-6">
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="font-medium">
                          سفارش #{order.id.toLocaleString("fa-IR")}
                        </span>
                        <span className="text-sm text-gray-600">
                          {new Date(order.submitted_at).toLocaleString("fa-IR")}
                        </span>
                      </div>
                      <OrderItemsList items={order.items} />
                      <div className="flex w-full items-center justify-between gap-3 border-t border-dashed border-primary pt-3">
                        <span className="font-bold text-primary">
                          جمع: {orderTotal.toLocaleString("fa-IR")} تومان
                        </span>
                        <Package size={24} className="shrink-0 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-600">هنوز سفارشی ثبت نکرده‌اید.</p>
          )}
        </TabsContent>

        <TabsContent value="comments" className="mt-5">
          {comments.length !== 0 ? (
            <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
              {comments.map((comment) => (
                <Card key={comment.id + comment.user_email}>
                  <CardContent className="flex flex-col items-start justify-start gap-3 pt-6">
                    <div className="flex items-center justify-start gap-3">
                      <User2
                        size={20}
                        className="h-8 w-8 rounded-full bg-primary p-1 text-white"
                      />
                      <span className="flex items-center justify-start gap-2 font-bold text-primary">
                        {comment.rate.toLocaleString("fa-IR")}
                        <Stars size={18} />
                      </span>
                    </div>
                    <h6 className="text-lg font-medium">{comment.title}</h6>
                    <p>{comment.content}</p>
                    <Link
                      href={`/products/${comment.product_id}`}
                      className="text-sm text-primary hover:underline"
                    >
                      مشاهده محصول
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">هنوز نظری ثبت نکرده‌اید.</p>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default Landing;
