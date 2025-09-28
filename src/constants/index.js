import { facebook, instagram, shieldTick, support, truckFast, twitter } from "../assets/icons";
import { bigShoe1, bigShoe2, bigShoe3,bigShoe4, customer1, customer2, shoe4, shoe5, shoe6, shoe7, thumbnailShoe1, thumbnailShoe2, thumbnailShoe3,thumbnailShoe4 } from "../assets/images";

export const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about-us", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#contact-us", label: "Contact Us" },
    { href: "/", label: "Sign-in/Register" },
];

export const shoes = [
    {
        thumbnail: thumbnailShoe1,
        bigShoe: bigShoe1,
    },
    {
        thumbnail: thumbnailShoe2,
        bigShoe: bigShoe2,
    },
    {
        thumbnail: thumbnailShoe3,
        bigShoe: bigShoe3,
    },
    {
        thumbnail: thumbnailShoe4,
        bigShoe: bigShoe4,
    },
];

export const statistics = [
    { value: '10k+', label: 'Brands' },
    { value: '800+', label: 'Shops' },
    { value: '500k+', label: 'Customers' },
];

export const products = [
    {
        imgURL: shoe7,
        name: "AirMax Fusion X",
        price: "Kshs 20,000.20",
    },
    {
        imgURL: shoe4,
        name: "Zoom Ultra Boost",
        price: "Kshs 21,000.20",
    },
    {
        imgURL: shoe5,
        name: "React Volt Runner",
        price: "Kshs 22,000.20",
    },
    {
        imgURL: shoe6,
        name: "Lunar Blaze Elite",
        price: "Kshs 23,000.20",
    },
];

export const services = [
        {
            imgURL: truckFast,
            label: "Quick Delivery",
            subtext: "Experience hassle-free shopping with our fast and dependable delivery service."
        },
        {
            imgURL: shieldTick,
            label: "Payment Security",
            subtext: "Enjoy secure and hassle-free transactions with our trusted payment options."
        },
        {
            imgURL: support,
            label: "Dedicated Support",
            subtext: "We’re here with a dedicated team to support you through every stage."
        },
    ];
    
    export const reviews = [
        {
            imgURL: customer1,
            customerName: ' Smith',
            rating: 4.5,
            feedback: "Outstanding product with incredible attention to detail. Beyond satisfied!"
        },
        {
            imgURL: customer2,
            customerName: 'Jane',
            rating: 4.5,
            feedback: "Not only did the product meet my expectations, it went above and beyond. I’m already looking forward to my next purchase!"
        }
    ];
    

export const footerLinks = [
    {
        title: "Products",
        links: [
            { name: "Air Force 1", link: "/" },
            { name: "Air Max 1", link: "/" },
            { name: "Air Jordan 1", link: "/" },
            { name: "Air Force 2", link: "/" },
            { name: "Hike Waffle Racer", link: "/" },
            { name: "Hike Cortez", link: "/" },
        ],
    },
    {
        title: "Help",
        links: [
            { name: "About us", link: "/" },
            { name: "FAQs", link: "/" },
            { name: "How it works", link: "/" },
            { name: "Privacy policy", link: "/" },
            { name: "Payment policy", link: "/" },
        ],
    },
    {
        title: "Get in touch",
        links: [
            { name: "customer@Hike.com", link: "mailto:customer@Hike.com" },
            { name: "+9255486333454", link: "tel:+9255486333454" },
        ],
    },
];

export const socialMedia = [
    { src: facebook, alt: "facebook logo" },
    { src: twitter, alt: "twitter logo" },
    { src: instagram, alt: "instagram logo" },
];