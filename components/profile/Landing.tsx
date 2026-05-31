"use client";

import { Profile } from "@/types/user";
import { Mail, Package, Stars, User2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const Landing: React.FC<{ profile: Profile }> = ({ profile }) => {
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
              className="bg-primary w-10 h-10 rounded-full text-white p-2"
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
            سفارش‌ها ({profile.orders.length.toLocaleString("fa-IR")})
          </TabsTrigger>
          <TabsTrigger value="comments" className="flex-1">
            نظرات ({profile.comments.length.toLocaleString("fa-IR")})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="mt-5">
          {profile.orders.length !== 0 ? (
            <div className="flex flex-col items-start justify-start gap-4">
              {profile.orders.map((order) => (
                <Card className="w-full" key={order.product.id}>
                  <CardContent className="flex items-center justify-between gap-4 pt-6">
                    <div className="flex items-center justify-start gap-4">
                      <div className="flex w-20 h-20 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                        <img
                          src={order.product.image}
                          alt={order.product.title}
                          className="h-full w-full object-contain p-2 mix-blend-multiply"
                        />
                      </div>
                      <div className="flex flex-col items-start justify-start gap-2">
                        <Link
                          href={`/products/${order.product.id}`}
                          className="font-medium hover:text-primary transition-colors"
                        >
                          {order.product.title}
                        </Link>
                        <span className="text-sm text-gray-600">
                          تعداد: {order.count.toLocaleString("fa-IR")}
                        </span>
                        <span className="text-primary font-bold">
                          {(
                            +order.product.price * order.count
                          ).toLocaleString("fa-IR")}{" "}
                          تومان
                        </span>
                      </div>
                    </div>
                    <Package size={24} className="text-primary shrink-0" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">هنوز سفارشی ثبت نکرده‌اید.</p>
          )}
        </TabsContent>

        <TabsContent value="comments" className="mt-5">
          {profile.comments.length !== 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
              {profile.comments.map((comment) => (
                <Card key={comment.id + comment.user_email}>
                  <CardContent className="flex flex-col items-start justify-start gap-3 pt-6">
                    <div className="flex items-center justify-start gap-3">
                      <User2
                        size={20}
                        className="bg-primary w-8 h-8 rounded-full text-white p-1"
                      />
                      <span className="flex items-center justify-start gap-2 text-primary font-bold">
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
