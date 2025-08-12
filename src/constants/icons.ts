import arrow from "@/icons/arrow.png";
import home from "@/icons/home.png";
import logo from "@/icons/logo.png";
import person from "@/icons/person.png";
import play from "@/icons/play.png";
import saved from "@/icons/saved.png";
import search from "@/icons/search.png";
import star from "@/icons/star.png";

const icons = {
    home,
    search,
    person,
    logo,
    saved,
    star,
    play,
    arrow,
};
export type IconsType = keyof typeof icons;
export default icons;
