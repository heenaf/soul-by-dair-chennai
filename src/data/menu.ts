// Real menu photography (provided by SOUL by DAIR)
import classicFries from "@/assets/menu/chicken-loaded-fries.jpg";
import chickenLoadedFries from "@/assets/menu/chicken-loaded-fries.jpg";
import koreanLoadedFries from "@/assets/menu/korean-chicken-loaded-fries.jpg";
import nashvilleLoadedFries from "@/assets/menu/souls-nashville-chicken-loaded-fries.jpg";
import smashSupremeLoadedFries from "@/assets/menu/smash-supreme-loaded-fries.jpg";
import shrimplyLoadedFries from "@/assets/menu/shrimply-loaded-fries.jpg";

import classicPops from "@/assets/menu/classic-pops.jpg";
import messyPops from "@/assets/menu/messy-pops.jpg";
import koreanPops from "@/assets/menu/korean-pops.jpg";
import angryPops from "@/assets/menu/angry-pops.jpg";
import shrimplyTheBest from "@/assets/menu/shrimply-the-best.jpg";

import classicTenders from "@/assets/menu/classic-fried-chicken-tenders.jpg";
import nashvilleTenders from "@/assets/menu/nashville-hot-fried-chicken-tenders.jpg";
import nashvilleWings from "@/assets/menu/nashville-hot-fried-chicken-wings.jpg";
import koreanWings from "@/assets/menu/korean-chicken-wings.jpg";

import classicSingle from "@/assets/menu/the-classic-single.jpg";
import classicDouble from "@/assets/menu/the-classic-double.jpg";
import nashvilleSingle from "@/assets/menu/nashville-hot-fried-single.jpg";
import nashvilleDouble from "@/assets/menu/nashville-hot-fried-double.jpg";
import koreanSingle from "@/assets/menu/the-korean-single.jpg";
import koreanDouble from "@/assets/menu/the-korean-double.jpg";
import grillMaster from "@/assets/menu/the-grill-master-single.jpg";

import steakhouseSupreme from "@/assets/menu/the-steakhouse-supreme.jpg";
import ultimateSteakhouse from "@/assets/menu/the-ultimate-steakhouse-supreme.jpg";
import smashBurger from "@/assets/menu/souls-smash-burger.jpg";
import caramelizedSmash from "@/assets/menu/souls-caramelized-onion-smash-burger.jpg";
import holyTrinity from "@/assets/menu/the-holy-trinity.jpg";
import doubleDouble from "@/assets/menu/the-double-double.jpg";

import tikkaMacsala from "@/assets/menu/souls-tikka-mac-sala.jpg";
import marryMe from "@/assets/menu/souls-marry-me.jpg";
import elegantAlfie from "@/assets/menu/elegant-alfie.jpg";

import coldCoffee from "@/assets/menu/cold-coffee.jpg";
import nutellaShake from "@/assets/menu/signature-nutella-shake.jpg";
import biscoffShake from "@/assets/menu/thick-biscoff.jpg";

import raspberry from "@/assets/menu/raspberry.jpg";
import watermelon from "@/assets/menu/watermelon.jpg";
import limeMint from "@/assets/menu/lime-mint.jpg";
import passionateBlue from "@/assets/menu/passionate-in-blue.jpg";
import blueLagoon from "@/assets/menu/blue-lagoon.jpg";

export type Item = { name: string; desc: string; price: string; img: string };
export type Category = { id: string; title: string; items: Item[] };

export const categories: Category[] = [
  {
    id: "lite-bites",
    title: "Lite Bites",
    items: [
      { name: "Classic Crispy Fries", desc: "Thick cut skin-on fries, salted to perfection.", price: "₹149", img: classicFries },
      { name: "SOUL's Spiced Crispy Fries", desc: "Thick cut skin-on (TCS) fries, seasoned with SOUL's signature spice blend.", price: "₹159", img: classicFries },
      { name: "Cheesy Loaded Fries", desc: "TCS fries tossed with cheese and sauces.", price: "₹189", img: chickenLoadedFries },
      { name: "Chicken Loaded Fries", desc: "Classic fried chicken pops and TCS fries loaded with sauces and seasonings.", price: "₹279", img: chickenLoadedFries },
      { name: "Korean Chicken Loaded Fries", desc: "Korean fried chicken pops and TCS fries loaded with sauces and seasonings.", price: "₹289", img: koreanLoadedFries },
      { name: "Nashville Chicken Loaded Fries", desc: "Nashville fried chicken and TCS fries loaded with sauces and seasonings.", price: "₹289", img: nashvilleLoadedFries },
      { name: "Sweet Chilly Chicken Loaded Fries", desc: "Sweet chilly chicken and TCS fries, fully loaded.", price: "₹289", img: chickenLoadedFries },
      { name: "Smash Supreme Loaded Fries", desc: "Double cheese smashed beef and TCS fries loaded with sauces and seasonings.", price: "₹309", img: smashSupremeLoadedFries },
      { name: "Shrimply Loaded Fries", desc: "Crispy fried shrimps and TCS fries loaded with sauces and seasonings.", price: "₹369", img: shrimplyLoadedFries },
    ],
  },
  {
    id: "pops",
    title: "Pops",
    items: [
      { name: "Classic Pops", desc: "Southern style no-mess fried chicken pops.", price: "₹229", img: classicPops },
      { name: "Messy Pops", desc: "Southern fried chicken loaded with our signature sauces.", price: "₹249", img: messyPops },
      { name: "Korean Pops", desc: "Southern fried chicken pops tossed in our signature Korean sauce.", price: "₹279", img: koreanPops },
      { name: "Angry Pops", desc: "Nashville hot fried chicken pops — hot and loaded with signature sauces.", price: "₹279", img: angryPops },
      { name: "Sweet Chilly Pops", desc: "Southern fried chicken pops with our sweet chilly seasoning.", price: "₹279", img: messyPops },
      { name: "Shrimply The Best", desc: "Crispy fried shrimps loaded with signature sauces and seasonings.", price: "₹299", img: shrimplyTheBest },
    ],
  },
  {
    id: "sides",
    title: "Sides — Wings & Tenders",
    items: [
      { name: "Classic Fried Chicken (W/T)", desc: "Classic southern fried chicken strips served with our signature sauces.", price: "₹199 / ₹259", img: classicTenders },
      { name: "Nashville Hot Fried Chicken (W/T)", desc: "Fried chicken dipped in hot chilli oil, seasoned with Nashville hot.", price: "₹239 / ₹279", img: nashvilleTenders },
      { name: "Nashville Hot Fried Wings", desc: "Wings tossed in our signature Nashville hot.", price: "₹239 / ₹279", img: nashvilleWings },
      { name: "Korean Chicken (W/T)", desc: "Fried chicken tossed in our signature Korean sauces and seasonings.", price: "₹239 / ₹279", img: koreanWings },
      { name: "Sweet Chilli Chicken (W/T)", desc: "Fried chicken tossed in our house-made sweet chilli sauce.", price: "₹239 / ₹279", img: classicTenders },
      { name: "Chicken Wonderland (W/T)", desc: "An assorted collection of all our wings and tenders varieties.", price: "₹619", img: koreanWings },
    ],
  },
  {
    id: "chicken-burgers",
    title: "Chicken Burgers",
    items: [
      { name: "The Classic — Single", desc: "Chicken thighs fried to perfection in our house-made buns and sauces.", price: "₹319", img: classicSingle },
      { name: "The Classic — Double", desc: "Double chicken thighs fried to perfection in our house-made buns and sauces.", price: "₹499", img: classicDouble },
      { name: "Nashville Hot Fried — Single", desc: "Crispy fried chicken thighs in our signature hot oil & Nashville seasoning.", price: "₹339", img: nashvilleSingle },
      { name: "Nashville Hot Fried — Double", desc: "Double Nashville hot fried chicken thighs.", price: "₹519", img: nashvilleDouble },
      { name: "The Korean — Single", desc: "Crispy chicken thighs tossed in house-made Korean Gochujang sauce.", price: "₹339", img: koreanSingle },
      { name: "The Korean — Double", desc: "Double Korean fried chicken thighs.", price: "₹519", img: koreanDouble },
      { name: "The Grill Master", desc: "Minced chicken grilled slowly, drenched with sauces and cheese on our buns.", price: "₹309 / ₹489", img: grillMaster },
    ],
  },
  {
    id: "beef-burgers",
    title: "Beef Burgers",
    items: [
      { name: "The Steakhouse Supreme", desc: "American steakhouse style — premium steak, freshly ground, slowly grilled, melted cheese & caramelised onions.", price: "₹369", img: steakhouseSupreme },
      { name: "SOUL's Smash Burger", desc: "Two beef ground balls smashed, double cheesed, with signature blend sauce.", price: "₹379", img: smashBurger },
      { name: "Caramelised Onion Smash Burger", desc: "Two beef balls smashed with onions, double cheesed, signature sauce.", price: "₹389", img: caramelizedSmash },
      { name: "The Holy Trinity", desc: "Triple beef balls smashed with cheese on each layer.", price: "₹439", img: holyTrinity },
      { name: "Ultimate Steakhouse Supreme", desc: "Two slowly grilled premium steak patties, layered with cheese & caramelised onions.", price: "₹489", img: ultimateSteakhouse },
      { name: "The Double Double", desc: "Four beef balls smashed with cheese on each layer.", price: "₹489", img: doubleDouble },
    ],
  },
  {
    id: "pasta",
    title: "Penne Pasta",
    items: [
      { name: "SOUL's Tikka Mac'sala", desc: "Penne al dente in rich creamy Indian tikka masala. (Paneer / Chicken)", price: "₹339 / ₹359", img: tikkaMacsala },
      { name: "SOUL's Marry Me", desc: "Signature 'Marry Me' seasoning with creamy sauce on al dente penne. (Veg / Chicken / Beef / Shrimp)", price: "₹339 / ₹369 / ₹379 / ₹399", img: marryMe },
      { name: "Elegant Alfie", desc: "Simple yet elegant Alfredo with cream, butter and cheese. (Veg / Chicken / Shrimp)", price: "₹239 / ₹259 / ₹299", img: elegantAlfie },
    ],
  },
  {
    id: "shakes",
    title: "Shakes",
    items: [
      { name: "Cold Coffee", desc: "Classic cold coffee.", price: "₹159", img: coldCoffee },
      { name: "Signature Nutella Shake", desc: "Our creamiest, most luxurious Nutella shake.", price: "₹269", img: nutellaShake },
      { name: "Thick Biscoff", desc: "The creamiest and thickest Biscoff shake.", price: "₹279", img: biscoffShake },
    ],
  },
  {
    id: "mojitos",
    title: "Mojitos",
    items: [
      { name: "Raspberry", desc: "Refreshing raspberry mojito.", price: "₹99", img: raspberry },
      { name: "Watermelon", desc: "Cool watermelon mojito.", price: "₹99", img: watermelon },
      { name: "Lime Mint", desc: "Classic lime & mint mojito.", price: "₹99", img: limeMint },
      { name: "Passionate in Blue", desc: "Passion fruit blue mojito.", price: "₹99", img: passionateBlue },
      { name: "Blue Lagoon", desc: "Blue lagoon mojito.", price: "₹99", img: blueLagoon },
    ],
  },
];

export const ZOMATO = "https://www.zomato.com/chennai/soul-by-dair-1-nungambakkam/order";
