import type { StaticImageData } from "next/image";
import coffee from "@/images/coffee.webp";
import happy from "@/images/happy.webp";
import jobInvoices from "@/images/job-invoices.webp";
import jobOrders from "@/images/job-orders.webp";
import jobQuestions from "@/images/job-questions.webp";
import jobStock from "@/images/job-stock.webp";
import costCoins from "@/images/cost-coins.webp";
import priceCare from "@/images/price-care.webp";
import priceOne from "@/images/price-one.webp";
import pricePersonal from "@/images/price-personal.webp";
import priceThree from "@/images/price-three.webp";
import puzzled from "@/images/puzzled.webp";
import step1 from "@/images/step-1.webp";
import step2 from "@/images/step-2.webp";
import step3 from "@/images/step-3.webp";

/** 3D pictures of the machine and its props. They have transparent backgrounds, so they work on any colour. */
export const happyMachine = happy;
export const puzzledMachine = puzzled;
export const coffeeMachine = coffee;

/** In the order of `home.prices`. */
export const priceArt = [priceOne, priceThree, priceCare];
/** In the order of `services.packages`. */
export const packageArt = [priceOne, priceThree, pricePersonal, priceCare];
/** In the order of `home.steps`. */
export const stepArt = [step1, step2, step3];

/** Picture and tile colour for each guide, by slug. */
export const guideArt: Record<string, { src: StaticImageData; tone: string }> = {
  "order-emails-to-spreadsheet": { src: jobOrders, tone: "bg-cream" },
  "ai-customer-questions-online-shop": { src: jobQuestions, tone: "bg-orange-soft" },
  "sync-shop-and-till-stock": { src: jobStock, tone: "bg-coal-soft" },
  "automate-invoice-reminders": { src: jobInvoices, tone: "bg-cream" },
  "ai-automation-cost-small-business": { src: costCoins, tone: "bg-cream" },
  "where-to-start-with-ai": { src: pricePersonal, tone: "bg-coal-soft" },
};
