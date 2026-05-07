
const pages = {
  "site1_index": `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="title" content="Happy Birthday Website 2.0 | Aoudumber Bade">
    <meta name="github" content="https://github.com/Aoudumber-Bade">
    <title>Mehwish Birthday</title>
    <style>@import url('https://fonts.googleapis.com/css2?family=Coiny&family=Titan+One&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Nerko+One&family=Sriracha&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
*{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
}
:root{
    --color-pink: #feecea;
    --color-white: #fff;
    --color-black: #333;
    --color-text-pink: #FF7882;
    --color-heart: #FF7882;
    --color-bg-letter: #fff8e4;
    --color-border: #DACCBF;
}
html{
    height: 100%;
}
body {
    position: relative;
    font-size: 16px;
    margin: 0;
    padding: 0;
    height: 100%;
    background-image:linear-gradient(var(--color-pink), var(--color-pink));
}
#wrapper{
    position: relative;
    background-color: transparent;
    background-image: linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 1) 75%, rgba(255, 255, 255, 1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255,1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 1) 75%, rgba(255, 255, 255, 1) 76%, transparent 77%, transparent);
    height:100%;
    background-size:80px 80px;
    overflow: hidden;
    z-index: 1;
}
.flag__birthday{
    display: flex;
    justify-content: space-between;
    transform: translateY(-200px);
    animation: translateYFlag 1.5s 2s forwards;
}
@keyframes translateYFlag{
    to{
        transform: translateY(-10px);
    }
}
.flag__birthday .flag__left{
    transform: rotate(-10deg) translate(-20px,30px);
}
.flag__birthday .flag__right{
    transform: rotate(10deg) translate(20px,30px) scaleX(-1);
}
.content{
    width: 100%;
    position: relative;
    display: flex;
    padding-top: 3rem;
}
.content .left, .content .right{
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
.content .left{
    width: 40%;
}
.content .right{
    width: 60%;
}
.left .btn{
    transform: scale(0);
    animation: scaleCricle 2s 16s forwards ease-in-out;
}
#btn__letter{
    position: relative;
    margin-top: 30px;
    background-color: var(--color-text-pink);
    outline: none;
    padding: 5px 15px;
    font-size: 1rem;
    border-radius: 50px;
    border: 3px solid var(--color-black);
    font-family: "Sriracha", cursive;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 2;
    transform: scale(1);
    transition: all .5s ease-in-out;
}
#btn__letter:active{
    transform: scale(0.7);
}
#btn__letter i{
    margin-left: 5px;
}
#btn__letter:hover{
    border-color: var(--color-heart);
    background-color: var(--color-heart);
    color: #fff;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
}

#btn__letter:hover i{
    animation: rotateHeart 1s infinite linear;
}
@keyframes rotateHeart{
    0%,50%, 100%{
        transform: rotate(0deg);
    }
    25%{
        transform: rotate(12deg);
    }
    75%{
        transform: rotate(-12deg);
    }
}
.title{
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
    font-family: "Titan One", sans-serif;
    font-size: 3rem;
    flex-direction: column;
    perspective: 1000px;
}
.title .happy, .title .birthday{
    position: relative;
    text-shadow: 4px 4px var(--color-black), 
                -4px 4px var(--color-black), 
                4px -4px var(--color-black), 
                -4px -4px var(--color-black), 
                4px 8px 0 var(--color-black);
    font-weight: bold;
    display: flex;
    justify-content: center;
}
.title .happy{
    color: var(--color-white);
}
.title .happy span, .title .birthday span{
    transform: translateY(50px);
    opacity: 0;
    visibility: hidden;
    animation: txtTranslateY .5s var(--t) forwards;
}
@keyframes txtTranslateY{
    100%{
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
    }
}
.title .birthday{
    color: var(--color-text-pink);
}

.title .hat{
    position: absolute;
    right: 45px;
    top: -350px;
    transform: rotate(-40deg);
    z-index: -1;
    animation: topHat 4s 7s forwards ease;
}
@keyframes topHat{
    20%, 30%{
        top: -30px;
        transform-origin: left;
        transform: rotate(-40deg);
    }
    35%, 100%{
        top: -30px;
        transform: rotate(0deg);
    }
}
.date__of__birth, .name{
    display: flex;
    justify-content:space-around;
    align-items: center;
    background-color: var(--color-text-pink);
    border-radius: 50px;
    margin-top: 20px;
    font-family: "Sriracha", cursive;
    
}
.date__of__birth{
    border: 3px solid var(--color-black);
    position: relative;
    transform: translateY(-100px);
    z-index: -1;
    opacity: 0;
    visibility: hidden;
    width: 0px;
    animation: dateOfBirth 5s 9s forwards;
}
@keyframes dateOfBirth{
    20%,40%{
        width: 0px;
        height: 0;
        transform: translateY(0px);
        opacity: 1;
        visibility: visible;
    }
    45%{
        transform: translateY(0px);
        opacity: 1;
        visibility: visible;
        width: 300px;
        height: 0px;
    }
    50%,100%{
        transform: translateY(0px);
        opacity: 1;
        visibility: visible;
        width: 300px;
        height: 50px;
    }
}
.name{
    position: absolute;
    padding: 0px 20px;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    border: 3px solid var(--color-black);
    font-family: 'Dancing Script', cursive;
}
.date__of__birth span, .name span{
    font-weight: bold;
    margin: 0px 40px;
}
.date__of__birth span{
    font-size: 1.2rem;
}
.name span{
    font-size: 1.7rem;
}
.right .box__account{
    position: relative;
    transform: translateY(700px);
    animation: topBoxImage 8s 7s forwards ease-in;
}
@keyframes topBoxImage{
    to{
        transform: translateY(0);
    }
}
.content .right .image{
    position: relative;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    align-items: center;
    border: 6px solid var(--color-black);
}
.content .right .image img{
    width: 100%;
    object-fit: cover;

}
.cricle{
    position: absolute;
    top: 20px;
    right: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    transform: scale(0);
    animation: scaleCricle 3s 15s forwards ease-in-out;
}
@keyframes scaleCricle {
    0%{
        transform: scale(0);
    }
    10%{
        transform: scale(1.3);
    }
    20%{
        transform: scale(0.7);
    }
    30%,100%{
        transform: scale(1);
    }

}
.text__cricle{
    width: 100px;
    height: 100px;
    background-color: var(--color-text-pink);
    border-radius: 50%;
    border: 5px solid var(--color-black);
    display: flex;
    justify-content: center;
    align-items: center;
    animation: rotateCricle 5s linear infinite;
}
@keyframes rotateCricle{
    to{
        transform: rotate(360deg);
    }
}
.text__cricle span{
    top: 0%;
    left: 50%;
    position: absolute;
    color: var(--color-black);
    transform: rotate(calc(var(--i) * 24deg));
    transform-origin: 0 45px;
    font-family: "Sriracha", cursive;
    text-transform: uppercase;
    font-size: 0.7rem;
}
.fa-heart{
    color: var(--color-heart);
    filter: drop-shadow(0 0 3px var(--color-heart));
    animation: scaleHeart 1s infinite linear;
}
.cricle .fa-heart{
    position: absolute;
    transform: scale(0.85);
}
@keyframes scaleHeart{
    50%{
        transform: scale(1.2);
    }
}
.right .balloon_one{
    position: absolute;
    top: -70px;
    left: -70px;
    animation: balloon1 2s infinite linear;
}
@keyframes balloon1{
    0%, 50%,100%{
        transform-origin: bottom right;
        transform: rotate(0deg);
    }
    25%{
        transform-origin: bottom right;
        transform: rotate(3deg);
    }
    75%{
        transform-origin: bottom right;
        transform: rotate(-3deg);
    }
}
.right .balloon_two{
    position: absolute;
    top: 170px;
    right: -65px;
    z-index: -1;
    transform: rotate(10deg);
    animation: balloon2 2s infinite linear;
}
@keyframes balloon2 {
    0%,50%,100%{
        transform-origin: bottom left;
        transform: rotate(10deg);
    }
    25%{
        transform-origin: bottom left;
        transform: rotate(7deg);
    }
    75%{
        transform-origin: bottom left;
        transform: rotate(13deg);
    }
}

.decorate_star{
    position: absolute;
    transform: scale(0);
    background-color: var(--color-black);
    clip-path: polygon(0 50%, 35% 35%, 50% 0, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%);
    animation: scaleCricle 3s var(--t) forwards, 
            scaleStar 2s 16s infinite ease-in-out;
}
.decorate_star.star1{
    width: 20px;
    height: 20px;
    top: 75px;
    left: 300px;
}
.decorate_star.star2{
    width: 15px;
    height: 20px;
    top: 35px;
    right: 360px;
}
.decorate_star.star3{
    width: 14px;
    height: 14px;
    top: 290px;
    left: 630px;
}
.decorate_star.star4{
    width: 18px;
    height: 18px;
    bottom: 60px;
    left: 35px;
}
.decorate_star.star5{
    width: 16px;
    height: 18px;
    bottom: 140px;
    left: 500px;
}
@keyframes scaleStar {
    25%{
        transform: scale(0.8);
    }
    50%{
        transform: scale(1.1);
    }
}
.decorate_bottom{
    position: absolute;
    right: 0;
    bottom: -10px;
}
.decorate_flower--one{
    position: absolute;
    top: 250px;
    left: 50px;
    transform: scale(0);
    animation: scaleCricle 3s var(--t) forwards ease-in-out;
}
.decorate_flower--two{
    position: absolute;
    top: 225px;
    left: 540px;
    transform: scale(0);
    animation: scaleCricle 3s var(--t) forwards ease-in-out;
}
.decorate_flower--three{
    position: absolute;
    top: 150px;
    right: 235px;
    transform: scale(0);
    animation: scaleCricle 3s var(--t) forwards ease-in-out;
}
.smiley__icon{
    position: absolute;
    bottom: 180px;
    left: 600px;
    transform: scale(0);
    animation: scaleCricle 3s 15s forwards ease-in-out;
}


.box__letter{
    position: fixed;
    top: 0;
    left: 0;
    background-color: rgba(0,0,0,.5);
    width: 100%;
    height: 100%;
    z-index: 10;
    display: none;
}
.box__letter .letter__border{
    position: absolute;
    width: 55vw;
    height: 450px;
    background-color: var(--color-white);
    border-radius: 27px;
    padding: 17px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
    display: none;
}
.letter__border .close{
    position: absolute;
    right: -10px;
    top: -10px;
    width: 30px;
    height: 30px;
    background-color: var(--color-white);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    cursor: pointer;
}
.letter__border .letter{
    width: 100%;
    height: 100%;
    background-color: var(--color-bg-letter);
    border-radius: 10px;
    padding-top: 15px;
}
.letter__border .letter .title__letter{
    text-align: center;
    font-family: 'Dancing Script', cursive;
    font-weight: bold;
    font-size: 2.4rem;
}
.title__letter .fa-solid{
    margin-left: 5px;
    font-size: 1.3rem;
}
.letter__border .letter .content__letter{
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    padding-top: 1.5rem;
    padding-bottom: 70px;
}
.letter__border .letter .content__letter .left{
    position: relative;
    width: 50%;
    height: 100%;
    padding: 1.7rem;
    border-right: 3px solid var(--color-border);
}
.content__letter .left #heart__letter{
    opacity: 0;
    width: 100%;
}
#heart__letter.animationOp{
    animation: opacityHeart 1s 1s forwards;
}
@keyframes opacityHeart{
    to{
        opacity: 1;
    }
}
.content__letter .left .heart{
    position: absolute;
    opacity: 0;
}
.content__letter .left .heart.animation{
    animation: scaleHeartLetter 1s var(--t) infinite ease-in-out;
}
@keyframes scaleHeartLetter{
    0%{
        opacity: 1;
        transform: scale(0);
    }
    10%{
        opacity: 1;
        transform: scale(1.3);
    }
    20%{
        opacity: 1;
        transform: scale(0.7);
    }
    30%,100%{
        opacity: 1;
        transform: scale(1);
    }
    
}
.content__letter .left .heart_1{
    top: 90px;
    left: 30px;
}
.content__letter .left .heart_2{
    top: 20px;
    right: 70px;
}
.content__letter .left .heart_3{
    bottom: 50px;
    left: 145px;
}
.content__letter .left .heart_4{
    top: 140px;
    right: 35px;
}
.content__letter .right{
    position: relative;
    width: 50%;
}
.content__letter .right .love__img{
    opacity: 0;
    position: absolute;
    right: 20px;
    top: -100px;
}
.love__img.animationOp{
    animation: opacityHeart 1s 1s forwards;
}
.content__letter .right .text__letter{
    margin-top: 60px;
    padding: 20px 15px 10px 15px;
    font-family: 'Dancing Script', cursive;
    font-size: 1.3rem;
}
.content__letter .right #mewmew{
    position: absolute;
    bottom: 0;
    right: 0;
    opacity: 0;
}
#mewmew.animationOp{
    animation: opacityHeart 1s 1s forwards;
}


#copy {
    position: fixed;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 1rem;
}

#copy a {
    text-decoration: none;
    color: #191919d7;
}

#copy p {
    color: #4275ff;
    text-align: center;
    font-weight: 700;
    cursor: pointer;
}



@media screen and (max-width: 658px)   {

    .flag__birthday .flag__left {
        transform: rotate(-10deg) translate(-119px,3px);
    }

    .flag__birthday .flag__right {
        transform: rotate(10deg) translate(-106px,39px) scaleX(-1);
    }

    .content {
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 25px;
        align-items: center;
        padding-top: 2rem;
    }

    .title {
        position: relative;
        width: 100%;
        display: flex;
        justify-content: center;
        font-family: "Titan One", sans-serif;
        font-size: 1.5rem;
        letter-spacing: 8px;
        flex-direction: column;
        perspective: 1000px;
    }

    #btn__letter {
        position: relative;
        margin-top: 17px;
        width: 209px;
        background-color: var(--color-text-pink);
        outline: none;
        padding: 6px 4px;
        font-size: 1rem;
        border-radius: 50px;
        border: 3px solid var(--color-black);
        font-family: "Sriracha", cursive;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 2;
        /* transform: scale(1); */
        transition: all .5s ease-in-out;
    }

    .cricle {
        position: absolute;
        top: 10px;
        right: -54px;
        display: flex;
        justify-content: center;
        align-items: center;
        transform: scale(0);
        animation: scaleCricle 3s 15s forwards ease-in-out;
    }

    .title .hat {
        position: absolute;
        right: -98px;
        top: -51px !important;
        transform: rotate(-40deg);
        z-index: -1;
        animation: topHat 4s 7s forwards ease;
    }

    .box__letter .letter__border {
        position: absolute;
        width: 90vw;
        height: 315px;
        background-color: var(--color-white);
        border-radius: 27px;
        padding: 17px;
        box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
        top: 50%;
        left: 50%;
        transform: translate(-50%,-50%);
        display: none;
    }

    .letter__border .letter {
        width: 100%;
        height: 100%;
        background-color: var(--color-bg-letter);
        border-radius: 10px;
        padding-top: 15px;
    }

    .letter__border .letter .title__letter {
        text-align: center;
        font-family: 'Dancing Script', cursive;
        font-weight: bold;
        font-size: 1.4rem;
    }

    .letter__border .letter .content__letter {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        padding-top: .7rem;
        padding-bottom: 70px;
    }

    .content__letter .right .text__letter {
        margin-top: -14px;
        padding: 20px 15px 10px 15px;
        font-family: 'Dancing Script', cursive;
        font-size: .8rem;
    }

    .content__letter .right .love__img {
        opacity: 0;
        position: absolute;
        right: 126px;
        top: 167px;
    }

    .love__img img {
 
            width: 84px;

    }

    .content .right .image {
        position: relative;
        width: 200px;
        height: 200px;
        border-radius: 50%;
        overflow: hidden;
        display: flex;
        align-items: center;
        border: 6px solid var(--color-black);
    }

    .name {
        position: absolute;
        padding: 0px 3px;
        bottom: -6px;
        border: 3px solid var(--color-black);
    }

    .name span {
        font-size: 1rem;
    }

    .right .balloon_one {
        position: absolute;
        top: 10px;
        left: -77px;
        animation: balloon1 2s infinite linear;
    }

    .right .balloon_one img{
        width: 76px !important;
    }


}







.boxMail{
    position: fixed;
    background: rgb(0, 0, 0, 0.8);
    width: 100%;
    height: 100%;
    opacity: 0;
    top: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    transform: scale(0.3);
    visibility: hidden;
    transition: all 0.5s;
    z-index: 100000000;
}
.boxMail.active{
    opacity: 1;
    visibility: visible;
    transform: scale(1);
}
.boxMail .boxMail-container{
    position: absolute;
    width: 750px;
    height: 500px;
    display: flex;
    margin: 0;
    transform: scale(0.9);
    -webkit-perspective: 2000px;
    perspective: 2000px;
    transition: all 0.5s;
}
.boxMail .boxMail-container:hover{
    transform: rotate(-5deg);
    filter: drop-shadow(0 0 10px #FF7882);
}
.boxMail .boxMail-container:hover .card1{
    transform: translate(-187px, -250px) rotateY(-140deg);
}
.boxMail .boxMail-container .card1,
.boxMail .boxMail-container .card2{
    position: absolute;
    width: 100%;
    height: 100%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    border: 1px solid black;
}
.boxMail .boxMail-container .card1 {
    position: absolute;
    width: 50%;
    height: 100%;
    background: linear-gradient(to right, #FF7882, #FF7882 63%);
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.boxMail-container .card1{
    z-index: 1;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    transform-origin: left;
    transition: all 1s ease-in-out;
}
.boxMail .boxMail-container .card1 .userImg{
    position: relative;
    width: 80px;
    height: 80px;
    background-color: white;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid white;
    cursor: pointer;
    margin-bottom: 20px;
}
.boxMail .boxMail-container .card1 .userImg img{
    position: absolute;
    object-fit: cover;
    width: calc(100%);
    height: calc(100%);
}
.boxMail .boxMail-container .card1 h3{
    font-family: 'Dancing Script', cursive;
    font-size: 40px;
    text-transform: uppercase;
    width: 80%;
    text-align: center;
    line-height: 1.5;
    letter-spacing: 5px;
    transform: rotate(-5deg);
    text-shadow: 0 0 5px white,
                0 0 10px white;
}
.boxMail .boxMail-container .card2{
    position: relative;
    width: 50%;
    height: 100%;
    background: linear-gradient(to right, #e0e0e0, #ffffff 30%);
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    transform-origin: left;
    transition: all 1s;
}
.boxMail .boxMail-container .card2 .card2-content {
    width: 100%;
    height: 100%;
    position: relative;
    background-color: #FF7882;
    transition: all 1s;
    overflow: hidden;
    font-family: "Inter", serif;
    color: #fff;
}
.boxMail .boxMail-container:hover .card2-content{
    transform: translate(20px, 20px);
    box-shadow: -1px -1px 5px rgb(0, 0, 0, 0.4);
}
.boxMail .boxMail-container .card2 h3{
    font-family: 'Dancing Script', cursive;
    padding: 20px 0px 10px 60px;
    opacity: 0;
    visibility: hidden;
    font-size: 25px;
    text-shadow: 0 0 8px #FF7882;
}
.boxMail .boxMail-container .card2:hover h3{
    animation: texth3 3s forwards;
    animation-delay: 2s;
    transition: 1s;
}
@keyframes texth3{
    0%{
        opacity: 1;
        visibility: visible;
        padding: 20px 0px 10px 60px;
    }
    100%{
        opacity: 1;
        visibility: visible;
        padding: 20px 0px 10px 152px; 
    }
}
.boxMail .boxMail-container .card2 h2{
    font-family: 'Dancing Script', cursive;
    padding: 0px 20px;
    text-indent: 20px;
    font-size: 22px;
    opacity: 0;
}
.boxMail .boxMail-container .card2:hover h2{
    animation: texth2 2s forwards;
    animation-delay: 4s;
    transition: 1s;
}
@keyframes texth2{
    0%{
        opacity: 0;
    }
    100%{
        opacity: 1;
    }
}
.boxMail .boxMail-container .card2 .card2-content .imageCute2{
    position: absolute;
    top: 5px;
    left: 20px;
    opacity: 0;
    transition: 1s;
}
.boxMail .boxMail-container .card2 .card2-content:hover .imageCute2{
    animation: cute3 1s linear infinite,
                cute4 3s 2s forwards;
    animation-delay: 2s;
    transition: 1s;
}
@keyframes cute3{
    0%{
        opacity: 1;
        transform: rotate(0deg);
    }
    25%{
        opacity: 1;
        transform: rotate(5deg);
    }
    50%{
        opacity: 1;
        transform: rotate(0deg);
    }
    75%{
        opacity: 1;
        transform: rotate(-5deg);
    }
    100%{
        opacity: 1;
        transform: rotate(0deg);
    }
}
@keyframes cute4{
    0%{
        left: 20px;
    }
    100%{
        left: 100px;
    }
}
.boxMail .boxMail-container .card2 .card2-content .imageCute2 img{
    width: 40px;
}
.boxMail .fa-xmark{
    position: fixed;
    top: 0;
    right: 0;
    font-size: 30px;
    padding: 10px 25px;
    cursor: pointer;
    color: white;
    z-index: 10000000000000000;
}</style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;700&family=Poppins:wght@400;600&display=swap"
        rel="stylesheet">
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"
        integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
</head>

<body>
    <div id="wrapper">
        <div class="flag__birthday">
            <img src="assets/site1_1.png" alt="" width="350" class="flag__left">
            <img src="assets/site1_1.png" alt="" width="350" class="flag__right">
        </div>
        <div class="content">
            <div class="left">
                <div class="title">
                    <h1 class="happy">
                        <span style="--t: 4s;">H</span>
                        <span style="--t: 4.2s;">a</span>
                        <span style="--t: 4.4s;">p</span>
                        <span style="--t: 4.6s;">p</span>
                        <span style="--t: 4.8s;">y</span>
                    </h1>
                    <h1 class="birthday">
                        <span style="--t: 5s;">B</span>
                        <span style="--t: 5.2s;">i</span>
                        <span style="--t: 5.4s;">r</span>
                        <span style="--t: 5.6s;">t</span>
                        <span style="--t: 5.8s;">h</span>
                        <span style="--t: 6s;">d</span>
                        <span style="--t: 6.2s;">a</span>
                        <span style="--t: 6.4s;">y</span>
                    </h1>
                    <div class="hat">
                        <img src="assets/site1_hat.png" alt="" width="130">
                    </div>
                </div>
                <div class="date__of__birth">
                    <span></span>
                </div>
                <div class="btn">
                    <button id="btn__letter">
                        <div class="mail">
                            Click Here Pachi   
                            <i class="fa-regular fa-envelope"></i>
                        </div>
                    </button>

                </div>
            </div>
            <div class="right">
                <div class="box__account">
                    <div class="image">
                        <img src="assets/1.jpg" alt="">
                    </div>
                    <div class="name">
                        <i class="fa-solid fa-heart"></i>
                        <span>Dear Pachi</span>
                        <i class="fa-solid fa-heart"></i>
                    </div>
                    <div class="balloon_one">
                        <img width="100px" src="assets/site1_balloon1.png" alt="">
                    </div>
                    <div class="balloon_two">
                        <img width="100px" src="assets/site1_balloon2.png" alt="">
                    </div>
                </div>
                <div class="cricle">
                    <div class="text__cricle">
                        <span style="--i: 1;">h</span>
                        <span style="--i: 2;">a</span>
                        <span style="--i: 3;">p</span>
                        <span style="--i: 4;">p</span>
                        <span style="--i: 5;">y</span>
                        <span style="--i: 6;">-</span>
                        <span style="--i: 7;">b</span>
                        <span style="--i: 8;">i</span>
                        <span style="--i: 9;">r</span>
                        <span style="--i: 10;">t</span>
                        <span style="--i: 11;">h</span>
                        <span style="--i: 12;">d</span>
                        <span style="--i: 13;">a</span>
                        <span style="--i: 14;">y</span>
                        <span style="--i: 15;">-</span>
                    </div>
                    <i class="fa-solid fa-heart"></i>
                </div>
            </div>
        </div>
        <div class="decorate_star star1" style="--t: 15s;"></div>
        <div class="decorate_star star2" style="--t: 15.2s;"></div>
        <div class="decorate_star star3" style="--t: 15.4s;"></div>
        <div class="decorate_star star4" style="--t: 15.6s;"></div>
        <div class="decorate_star star5" style="--t: 15.8s;"></div>
        <div class="decorate_flower--one" style="--t: 15s;">
            <img width="20" src="assets/site1_decorate_flower.png" alt="">
        </div>
        <div class="decorate_flower--two" style="--t: 15.3s;">
            <img width="20" src="assets/site1_decorate_flower.png" alt="">
        </div>
        <div class="decorate_flower--three" style="--t: 15.6s;">
            <img width="20" src="assets/site1_decorate_flower.png" alt="">
        </div>
        <div class="decorate_bottom">
            <img src="assets/site1_decorate.png" alt="" width="100">
        </div>
        <div class="smiley__icon">
            <img src="assets/site1_smiley_icon.png" alt="" width="100">
        </div>


        <div class="boxMail">
            <i class="fa-solid fa-xmark"></i>
            <div class="boxMail-container">
                <div class="card1">
                    <div class="userImg">
                        <img src="assets/1.jpg" alt="">
                    </div>
                    <h4 class="username">To: Pachi 💖<span class="underline"></span></h4>

                    <h3>Happy Birthday</h3>
                    <div class="imageCute">
                        <img src="assets/site1_cute1.png" alt="">
                    </div>
                </div>
                <div class="card2">
                    <div class="card2-content">
                        <h3>To You!</h3>
                        <h2>
                        Happy Birthday to the sweetest soul 💖✨
                        May your smile always shine this bright and your life be filled with love, happiness, laughter, and beautiful memories.
                        Stay blessed, stay joyful, and keep spreading positivity everywhere you go 🎂🎉🌸
                        Happy Birthday once again 🥳❤️
                        </h2>

                        <div class="imageCute2">
                            <img src="assets/site1_cute2.png" alt="">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</body>
<script>
    let datetxt = "08 May";
    let datatxtletter = "My love. You are a very special girl. I always silently thank you for coming into my life. Today, I wish you all the best, lots of health, and lots of joy. I always hope we will celebrate many more birthdays like this together. Happy birthday to you.💕";
    let titleLetter = "To you";
    let charArrDate = datetxt.split('');
    let charArrDateLetter = datatxtletter.split('');
    let charArrTitle = titleLetter.split('');
    let currentIndex = 0;
    let currentIndexLetter = 0;
    let currentIndexTitle = 0;
    let date__of__birth = document.querySelector(".date__of__birth span");
    let text__letter = document.querySelector(".text__letter p");
    setTimeout(function () {
        timeDatetxt = setInterval(function () {
            if (currentIndex < charArrDate.length) {
                date__of__birth.textContent += charArrDate[currentIndex];
                currentIndex++;
            }
            else {
                let i = document.createElement("i");
                i.className = "fa-solid fa-star"
                document.querySelector(".date__of__birth").prepend(i)
                document.querySelector(".date__of__birth").appendChild(i.cloneNode(true))
                clearInterval(timeDatetxt)
            }
        }, 100)
    }, 12000)

    var intervalContent;
    var intervalTitle;
    $("#btn__letter").on("click", function () {
        $(".box__letter").slideDown()
        setTimeout(function () {
            $(".letter__border").slideDown();
        }, 1000)
        setTimeout(function () {
            intervalTitle = setInterval(function () {
                if (currentIndexTitle < charArrTitle.length) {
                    document.querySelector(".title__letter").textContent += charArrTitle[currentIndexTitle];
                    let i = document.createElement("i");
                    i.className = "fa-solid fa-heart"
                    document.querySelector(".title__letter").appendChild(i)
                    currentIndexTitle++;
                }
                else {
                    clearInterval(intervalTitle)
                }
            }, 100)
        }, 2000)
        setTimeout(function () {
            document.querySelector("#heart__letter").classList.add("animationOp");
            document.querySelector(".love__img").classList.add("animationOp");
            document.querySelector("#mewmew").classList.add("animationOp");
        }, 2800)
        setTimeout(function () {
            document.querySelectorAll(".heart").forEach((item) => {
                item.classList.add("animation")
            })
        }, 3500)
        setTimeout(function () {
            intervalContent = setInterval(function () {
                if (currentIndexLetter < charArrDateLetter.length) {
                    text__letter.textContent += charArrDateLetter[currentIndexLetter];
                    currentIndexLetter++;
                }
                else {
                    clearInterval(intervalContent)
                }
            }, 50)
        }, 6000)
    })
    $(".close").on("click", function () {
        clearInterval(intervalContent)
        document.querySelector(".title__letter").textContent = "";
        text__letter.textContent = "";
        currentIndexLetter = 0
        currentIndexTitle = 0
        document.querySelector("#heart__letter").classList.remove("animationOp");
        document.querySelector(".love__img").classList.remove("animationOp");
        document.querySelector("#mewmew").classList.remove("animationOp");
        document.querySelectorAll(".heart").forEach((item) => {
            item.classList.remove("animation")
        })
        $(".box__letter").slideUp();
        $(".letter__border").slideUp();
    })



    let mailBox = document.querySelector('.mail')
    let boxmail = document.querySelector('.boxMail')
    var close = document.querySelector('.fa-xmark')
    mailBox.onclick = function () {
        mailBox.classList.toggle('active')
        boxmail.classList.add('active')
    }

    close.addEventListener('click', function () {
        boxmail.classList.remove('active')
    })
</script>

</html>`,
  "site2_index": `<html lang="en"><script src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/content/location/location.js" id="eppiocemhmnlbhjplcgkofciiegomcon"></script><script src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/libs/extend-native-history-api.js"></script><script src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/libs/requests.js"></script><head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Happy Birthday My Gurl!</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Comic Sans MS', cursive, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
            height: 100vh;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            position: relative;
        }

        .container {
            text-align: center;
            z-index: 10;
            padding: 2rem;
            max-width: 800px;
            background-color: rgba(255, 255, 255, 0.2);
            border-radius: 20px;
            backdrop-filter: blur(5px);
            box-shadow: 0 8px 32px rgba(255, 105, 180, 0.3);
            transition: all 0.5s ease;
        }

        .container:hover {
            box-shadow: 0 8px 32px rgba(255, 105, 180, 0.5);
        }

        h1 {
            font-size: 3.5rem;
            color: #FF1493;
            text-shadow: 2px 2px 8px rgba(255, 255, 255, 0.8);
            margin-bottom: 1.5rem;
            opacity: 0;
            animation: bounce-in 1.5s forwards 0.5s;
        }

        .subtitle {
            font-size: 1.8rem;
            color: #8A2BE2;
            margin-bottom: 2rem;
            text-shadow: 1px 1px 4px rgba(255, 255, 255, 0.6);
            opacity: 0;
        }

        .next-button {
            padding: 1rem 3rem;
            font-size: 1.5rem;
            background: linear-gradient(45deg, #FF1493, #8A2BE2);
            color: white;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(255, 20, 147, 0.5);
            transition: all 0.3s ease;
            opacity: 0;
            animation: fade-in 1s forwards 3s;
        }

        .next-button:hover {
            transform: scale(1.05) translateY(-5px);
            box-shadow: 0 6px 20px rgba(255, 20, 147, 0.7);
            background: linear-gradient(45deg, #8A2BE2, #FF1493);
        }


        .confetti, .balloon, .heart, .star {
            position: absolute;
            width: 20px;
            height: 20px;
            background-size: contain;
            background-repeat: no-repeat;
            z-index: 1;
            opacity: 0.8;
            pointer-events: none;
        }

        .balloon {
            width: 40px;
            height: 50px;
        }

        .heart {
            width: 25px;
            height: 25px;
        }

        .star {
            width: 15px;
            height: 15px;
        }

        @keyframes float {
            0% {
                transform: translateY(0) rotate(0deg);
            }
            50% {
                transform: translateY(-20px) rotate(10deg);
            }
            100% {
                transform: translateY(0) rotate(0deg);
            }
        }

        @keyframes sway {
            0% {
                transform: translateX(0);
            }
            50% {
                transform: translateX(20px);
            }
            100% {
                transform: translateX(0);
            }
        }

        @keyframes sparkle {
            0%, 100% {
                opacity: 0.4;
            }
            50% {
                opacity: 1;
                filter: drop-shadow(0 0 5px white);
            }
        }

        @keyframes bounce-in {
            0% {
                transform: scale(0);
                opacity: 0;
            }
            60% {
                transform: scale(1.1);
                opacity: 1;
            }
            80% {
                transform: scale(0.9);
                opacity: 1;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }

        @keyframes fade-in {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes typewriter {
            from {
                width: 0;
            }
            to {
                width: 100%;
            }
        }

        .typewriter-container {
            display: inline-block;
            margin: 0 auto;
            position: relative;
            max-width: 100%;
            overflow: hidden;
            height: 2.5rem;
        }

        .typewriter-text {
            position: relative;
            white-space: nowrap;
            overflow: hidden;
            width: 0;
            animation: typewriter 3s steps(50) forwards 1.5s;
        }

        .cursor {
            position: absolute;
            right: -5px;
            width: 3px;
            height: 100%;
            background-color: #8A2BE2;
            animation: blink 0.8s infinite;
        }

        @keyframes blink {
            0%, 100% {
                opacity: 1;
            }
            50% {
                opacity: 0;
            }
        }

        @media (max-width: 768px) {
            h1 {
                font-size: 2.5rem;
            }
            .subtitle {
                font-size: 1.3rem;
            }
            .container {
                width: 90%;
                padding: 1.5rem;
            }
            .next-button {
                padding: 0.8rem 2rem;
                font-size: 1.2rem;
            }

        }
    </style>
<script bis_use="true" type="text/javascript" charset="utf-8" data-bis-config="[&quot;facebook.com/&quot;,&quot;twitter.com/&quot;,&quot;youtube-nocookie.com/embed/&quot;,&quot;//vk.com/&quot;,&quot;//www.vk.com/&quot;,&quot;linkedin.com/&quot;,&quot;//www.linkedin.com/&quot;,&quot;//instagram.com/&quot;,&quot;//www.instagram.com/&quot;,&quot;//www.google.com/recaptcha/api2/&quot;,&quot;//hangouts.google.com/webchat/&quot;,&quot;//www.google.com/calendar/&quot;,&quot;//www.google.com/maps/embed&quot;,&quot;spotify.com/&quot;,&quot;soundcloud.com/&quot;,&quot;//player.vimeo.com/&quot;,&quot;//disqus.com/&quot;,&quot;//tgwidget.com/&quot;,&quot;//js.driftt.com/&quot;,&quot;friends2follow.com&quot;,&quot;/widget&quot;,&quot;login&quot;,&quot;//video.bigmir.net/&quot;,&quot;blogger.com&quot;,&quot;//smartlock.google.com/&quot;,&quot;//keep.google.com/&quot;,&quot;/web.tolstoycomments.com/&quot;,&quot;moz-extension://&quot;,&quot;chrome-extension://&quot;,&quot;/auth/&quot;,&quot;//analytics.google.com/&quot;,&quot;adclarity.com&quot;,&quot;paddle.com/checkout&quot;,&quot;hcaptcha.com&quot;,&quot;recaptcha.net&quot;,&quot;2captcha.com&quot;,&quot;accounts.google.com&quot;,&quot;www.google.com/shopping/customerreviews&quot;,&quot;buy.tinypass.com&quot;,&quot;gstatic.com&quot;,&quot;secureir.ebaystatic.com&quot;,&quot;docs.google.com&quot;,&quot;contacts.google.com&quot;,&quot;github.com&quot;,&quot;mail.google.com&quot;,&quot;chat.google.com&quot;,&quot;audio.xpleer.com&quot;,&quot;keepa.com&quot;,&quot;static.xx.fbcdn.net&quot;,&quot;sas.selleramp.com&quot;,&quot;1plus1.video&quot;,&quot;console.googletagservices.com&quot;,&quot;//lnkd.demdex.net/&quot;,&quot;//radar.cedexis.com/&quot;,&quot;//li.protechts.net/&quot;,&quot;challenges.cloudflare.com/&quot;,&quot;ogs.google.com&quot;]" src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/traffic.js"></script><style type="text/css">
@font-face {
	font-family: 'Atlassian Sans';
	font-style: normal;
	font-weight: 400 653;
	font-display: swap;
	src:
		url('chrome-extension://liecbddmkiiihnedobmlmillhodjkdmb/fonts/AtlassianSans-latin.woff2') format('woff2');
	unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304,
		U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}</style></head>
<body bis_register="W3sibWFzdGVyIjp0cnVlLCJleHRlbnNpb25JZCI6ImVwcGlvY2VtaG1ubGJoanBsY2drb2ZjaWllZ29tY29uIiwiYWRibG9ja2VyU3RhdHVzIjp7IkRJU1BMQVkiOiJkaXNhYmxlZCIsIkZBQ0VCT09LIjoiZGlzYWJsZWQiLCJUV0lUVEVSIjoiZGlzYWJsZWQiLCJSRURESVQiOiJkaXNhYmxlZCIsIlBJTlRFUkVTVCI6ImRpc2FibGVkIiwiSU5TVEFHUkFNIjoiZGlzYWJsZWQiLCJMSU5LRURJTiI6ImRpc2FibGVkIiwiQ09ORklHIjoiZGlzYWJsZWQifSwidmVyc2lvbiI6IjIuMC4yMiIsInNjb3JlIjoyMDAyMn1d" __processed_0f899d02-c977-4ac2-8af0-0af2181c0594__="true" data-new-gr-c-s-check-loaded="14.1235.0" data-gr-ext-installed="">
    <div class="container" bis_skin_checked="1">
        <h1 style="text-shadow: rgb(255, 255, 255) 0px 0px 10px, rgba(255, 255, 255, 0.8) 0px 0px 20px, rgba(255, 20, 147, 0.6) 0px 0px 30px;">Happy Birthday, </br>My Gurl! </br>🎉🎂</h1>
        <div class="typewriter-container" bis_skin_checked="1">
            <div class="subtitle typewriter-text" bis_skin_checked="1">
                Hey Bestie! Ready for your special surprise? Click to continue!
                <span class="cursor"></span>
            </div>
        </div>
        <button class="next-button" onclick="goToNextPage()">Let's Go! ✨</button>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/gsap.min.js"></script>
    <script>

        // Function to go to next page
        function goToNextPage() {
            // Add a bounce effect before navigating
            gsap.to('.next-button', {
                scale: 1.2,
                yoyo: true,
                repeat: 1,
                duration: 0.3,
                onComplete: () => {
                    // Change this URL to your next page
                    window.parent.loadPage("site2_memorylane");
                    
                    // For demonstration, we'll just show an alert
                    
                }
            });
        }

        // Create confetti, balloons, hearts, and stars
        function createFloatingElements() {
            const colors = ['#FF1493', '#8A2BE2', '#FFD700', '#FF4500', '#00BFFF', '#32CD32'];
            const elements = ['confetti', 'balloon', 'heart', 'star'];
            const confettiShapes = ['▲', '■', '●', '★', '♥', '♦', '✦', '✧'];
            
            for (let i = 0; i < 100; i++) {
                setTimeout(() => {
                    const element = document.createElement('div');
                    
                    // Randomly pick an element type
                    const elementType = elements[Math.floor(Math.random() * elements.length)];
                    element.className = elementType;
                    
                    // Set random position
                    element.style.left = Math.random() * 100 + 'vw';
                    element.style.top = -30 + 'px';
                    
                    // Set random color
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    
                    // Different styling based on element type
                    if (elementType === 'confetti') {
                        const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
                        element.innerHTML = shape;
                        element.style.color = color;
                        element.style.fontSize = (Math.random() * 20 + 10) + 'px';
                        element.style.transform = \`rotate(\${Math.random() * 360}deg)\`;
                    } else if (elementType === 'balloon') {
                        element.innerHTML = '🎈';
                        element.style.fontSize = (Math.random() * 30 + 20) + 'px';
                        element.style.filter = \`hue-rotate(\${Math.random() * 360}deg)\`;
                    } else if (elementType === 'heart') {
                        element.innerHTML = '❤️';
                        element.style.fontSize = (Math.random() * 20 + 10) + 'px';
                        element.style.filter = \`hue-rotate(\${Math.random() * 360}deg)\`;
                    } else if (elementType === 'star') {
                        element.innerHTML = '✨';
                        element.style.fontSize = (Math.random() * 15 + 10) + 'px';
                    }
                    
                    // Add to body
                    document.body.appendChild(element);
                    
                    // Animate with GSAP
                    gsap.to(element, {
                        y: window.innerHeight + 100,
                        x: '+=' + (Math.random() * 200 - 100),
                        rotation: Math.random() * 360,
                        duration: Math.random() * 10 + 5,
                        ease: "power1.out",
                        onComplete: () => {
                            document.body.removeChild(element);
                        }
                    });
                    
                    // Add some sparkle animation
                    if (Math.random() > 0.7) {
                        gsap.to(element, {
                            opacity: 0.5,
                            yoyo: true,
                            repeat: -1,
                            duration: 0.5,
                            ease: "sine.inOut"
                        });
                    }
                    
                }, i * 200); // Staggered start times
            }
        }

        // Start floating elements on load
        window.addEventListener('load', createFloatingElements);
        
        // Create new elements periodically
        setInterval(createFloatingElements, 5000);
        
        // Add a subtle sparkle effect to the heading
        gsap.to('h1', {
            textShadow: "0 0 10px rgba(255, 255, 255, 1), 0 0 20px rgba(255, 255, 255, 0.8), 0 0 30px rgba(255, 20, 147, 0.6)",
            repeat: -1,
            yoyo: true,
            duration: 2
        });
        
        // Responsive adjustments
        function handleResize() {
            // Add responsive adjustments if needed
        }
        
        window.addEventListener('resize', handleResize);
        handleResize();
    </script>
</body></html>`,
  "site2_memorylane": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Memory Lane - Birthday Memories</title>
    <style>
      @import url("https://fonts.googleapis.com/css2?family=Pacifico&family=Poppins:wght@400;600&display=swap");

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Poppins", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }

      body {
        background: linear-gradient(
          135deg,
          #ffcee6 0%,
          #ffd6f1 50%,
          #e4f9ff 100%
        );
        min-height: 100vh;
        overflow-x: hidden;
        position: relative;
      }

      .confetti {
        position: fixed;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
      }

      .confetti-piece {
        position: absolute;
        width: 10px;
        height: 10px;
        background: #ffd1f9;
        top: -20px;
        opacity: 0;
      }

      .scrapbook-bg {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ff9eda' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E");
        opacity: 0.7;
        z-index: -1;
      }

      .memory-lane-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
      }

      .header {
        text-align: center;
        margin-bottom: 3rem;
        animation: float 3s ease-in-out infinite;
      }

      .header h1 {
        font-size: 3.5rem;
        color: #ff4e91;
        margin-bottom: 1rem;
        font-family: "Pacifico", cursive;
        text-shadow: 3px 3px 0px rgba(255, 165, 213, 0.5);
        animation: heartbeat 1.5s ease-in-out infinite;
      }

      .header p {
        font-size: 1.2rem;
        color: #8858a3;
        max-width: 700px;
        margin: 0 auto;
        line-height: 1.6;
        background: rgba(255, 255, 255, 0.5);
        padding: 1rem;
        border-radius: 20px;
        box-shadow: 0 5px 15px rgba(255, 105, 180, 0.2);
      }

      .gallery-container {
        position: relative;
        margin: 2rem 0;
      }

      .slideshow-controls {
        display: flex;
        justify-content: center;
        margin-bottom: 2rem;
        opacity: 0;
        animation: fadeIn 1s forwards 1s;
      }

      .btn {
        padding: 0.8rem 1.5rem;
        margin: 0 0.5rem;
        background: linear-gradient(45deg, #ff6ec4, #7873f5);
        color: white;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-size: 1rem;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(255, 110, 196, 0.5);
      }

      .btn:hover {
        background: linear-gradient(45deg, #7873f5, #ff6ec4);
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 6px 20px rgba(255, 110, 196, 0.7);
      }

      .btn i {
        margin-right: 0.5rem;
      }

      .gallery {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 1.5rem;
        padding: 1.5rem 0;
        -webkit-overflow-scrolling: touch;
        scroll-behavior: smooth;
        scrollbar-width: thin;
        scrollbar-color: #ff6ec4 #ffcee6;
      }

      .gallery::-webkit-scrollbar {
        height: 8px;
      }

      .gallery::-webkit-scrollbar-track {
        background: #ffcee6;
        border-radius: 10px;
      }

      .gallery::-webkit-scrollbar-thumb {
        background: #ff6ec4;
        border-radius: 10px;
      }

      .memory-card {
        flex: 0 0 auto;
        width: 300px;
        height: 400px;
        position: relative;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 10px 25px rgba(255, 105, 180, 0.3);
        transform: translateY(50px) rotate(var(--rotate, 0deg));
        opacity: 0;
        transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border: 8px solid white;
      }

      .memory-card.visible {
        transform: translateY(0) rotate(var(--rotate, 0deg));
        opacity: 1;
      }

      .memory-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .memory-card:hover .memory-img {
        transform: scale(1.08);
      }

      .memory-caption {
        position: absolute;
        bottom: -100%;
        left: 0;
        width: 100%;
        background: rgba(255, 105, 180, 0.85);
        color: white;
        padding: 1.2rem;
        transition: bottom 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55);
        border-bottom-left-radius: 15px;
        border-bottom-right-radius: 15px;
        font-size: 1.1rem;
        text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.3);
      }

      .memory-card:hover .memory-caption {
        bottom: 0;
      }

      .memory-card::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(
          circle at center,
          transparent 50%,
          rgba(255, 255, 255, 0.2) 100%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1;
      }

      .memory-card:hover::before {
        opacity: 1;
      }

      .card-tape {
        position: absolute;
        width: 100px;
        height: 35px;
        background: rgba(255, 255, 255, 0.8);
        top: -15px;
        left: 50%;
        transform: translateX(-50%) rotate(var(--rotate, 2deg));
        z-index: 2;
        box-shadow: 0 0 10px rgba(255, 20, 147, 0.2);
      }

      .card-sticker {
        position: absolute;
        width: 40px;
        height: 40px;
        z-index: 3;
        bottom: 10px;
        right: 10px;
        transform: rotate(15deg);
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.2));
        animation: bounce 2s infinite;
      }

      .navigation-buttons {
        display: flex;
        justify-content: space-between;
        margin-top: 3rem;
      }

      #nextButton {
        background: linear-gradient(45deg, #ff4e91, #ff9a8b);
        font-size: 1.1rem;
        padding: 1rem 2rem;
        position: relative;
        overflow: hidden;
        animation: pulse 2s infinite;
      }

      #nextButton::before {
        content: "";
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: rgba(255, 255, 255, 0.2);
        transform: rotate(45deg);
        animation: shine 3s infinite;
      }

      #nextButton:hover {
        transform: translateY(-4px) scale(1.05);
        box-shadow: 0 8px 25px rgba(255, 78, 145, 0.5);
      }

      #backButton {
        background: linear-gradient(45deg, #a485ff, #75c6ff);
      }

      .sticker {
        position: absolute;
        width: 60px;
        height: 60px;
        z-index: 5;
        filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.3));
        pointer-events: none;
        animation: float 3s ease-in-out infinite;
      }

      .sticker1 {
        top: 10%;
        left: 5%;
        animation-delay: 0.2s;
      }

      .sticker2 {
        bottom: 15%;
        right: 5%;
        animation-delay: 0.5s;
      }

      .sticker3 {
        bottom: 30%;
        left: 10%;
        animation-delay: 0.8s;
      }

      .sticker4 {
        top: 20%;
        right: 10%;
        animation-delay: 1.2s;
      }

      .balloon {
        position: fixed;
        width: 60px;
        height: 70px;
        background: radial-gradient(circle at 30% 30%, #ff7eb9, #ff1493);
        border-radius: 50%;
        box-shadow: inset -5px -5px 0 rgba(0, 0, 0, 0.1);
        animation: floatUp 15s linear infinite;
        z-index: -1;
      }

      .balloon::before {
        content: "";
        position: absolute;
        width: 2px;
        height: 80px;
        background: rgba(0, 0, 0, 0.2);
        top: 100%;
        left: 50%;
      }

      @keyframes floatUp {
        0% {
          transform: translateY(100vh) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translateY(-100vh) rotate(360deg);
          opacity: 0;
        }
      }

      @keyframes float {
        0%,
        100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-10px) rotate(5deg);
        }
      }

      @keyframes bounce {
        0%,
        100% {
          transform: scale(1) rotate(15deg);
        }
        50% {
          transform: scale(1.2) rotate(20deg);
        }
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes scaleIn {
        from {
          transform: scale(0.8);
          opacity: 0;
        }
        to {
          transform: scale(1);
          opacity: 1;
        }
      }

      @keyframes pulse {
        0% {
          transform: scale(1);
          box-shadow: 0 4px 15px rgba(255, 110, 196, 0.5);
        }
        50% {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(255, 110, 196, 0.7);
        }
        100% {
          transform: scale(1);
          box-shadow: 0 4px 15px rgba(255, 110, 196, 0.5);
        }
      }

      @keyframes shine {
        0% {
          left: -100%;
          opacity: 0;
        }
        20% {
          left: 100%;
          opacity: 0.6;
        }
        100% {
          left: 100%;
          opacity: 0;
        }
      }

      @keyframes heartbeat {
        0% {
          transform: scale(1);
        }
        25% {
          transform: scale(1.05);
        }
        50% {
          transform: scale(1);
        }
        75% {
          transform: scale(1.05);
        }
        100% {
          transform: scale(1);
        }
      }

      @keyframes floatDown {
        0% {
          transform: translateY(-10px) rotate(0);
          opacity: 1;
        }
        100% {
          transform: translateY(100vh) rotate(360deg);
          opacity: 0;
        }
      }

      @media (max-width: 768px) {
        .header h1 {
          font-size: 2.5rem;
        }

        .memory-card {
          width: 250px;
          height: 330px;
        }

        .gallery {
          gap: 1rem;
        }

        .sticker {
          width: 45px;
          height: 45px;
        }
      }

      @media (max-width: 480px) {
        .header h1 {
          font-size: 2rem;
        }

        .header p {
          font-size: 1rem;
        }

        .memory-card {
          width: 220px;
          height: 300px;
        }

        .navigation-buttons {
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        .btn {
          width: 100%;
          max-width: 200px;
        }
      }
    </style>
    <script
      bis_use="true"
      type="text/javascript"
      charset="utf-8"
      data-bis-config='["facebook.com/","twitter.com/","youtube-nocookie.com/embed/","//vk.com/","//www.vk.com/","linkedin.com/","//www.linkedin.com/","//instagram.com/","//www.instagram.com/","//www.google.com/recaptcha/api2/","//hangouts.google.com/webchat/","//www.google.com/calendar/","//www.google.com/maps/embed","spotify.com/","soundcloud.com/","//player.vimeo.com/","//disqus.com/","//tgwidget.com/","//js.driftt.com/","friends2follow.com","/widget","login","//video.bigmir.net/","blogger.com","//smartlock.google.com/","//keep.google.com/","/web.tolstoycomments.com/","moz-extension://","chrome-extension://","/auth/","//analytics.google.com/","adclarity.com","paddle.com/checkout","hcaptcha.com","recaptcha.net","2captcha.com","accounts.google.com","www.google.com/shopping/customerreviews","buy.tinypass.com","gstatic.com","secureir.ebaystatic.com","docs.google.com","contacts.google.com","github.com","mail.google.com","chat.google.com","audio.xpleer.com","keepa.com","static.xx.fbcdn.net","sas.selleramp.com","1plus1.video","console.googletagservices.com","//lnkd.demdex.net/","//radar.cedexis.com/","//li.protechts.net/","challenges.cloudflare.com/","ogs.google.com"]'
      src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/traffic.js"
    ></script>
    <style type="text/css">
      @font-face {
        font-family: "Atlassian Sans";
        font-style: normal;
        font-weight: 400 653;
        font-display: swap;
        src: url("chrome-extension://liecbddmkiiihnedobmlmillhodjkdmb/fonts/AtlassianSans-latin.woff2")
          format("woff2");
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
          U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
          U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
    </style>
  </head>
  <body
    __processed_8f192fbf-a0ce-4632-9977-63aaa713b3a5__="true"
    bis_register="W3sibWFzdGVyIjp0cnVlLCJleHRlbnNpb25JZCI6ImVwcGlvY2VtaG1ubGJoanBsY2drb2ZjaWllZ29tY29uIiwiYWRibG9ja2VyU3RhdHVzIjp7IkRJU1BMQVkiOiJkaXNhYmxlZCIsIkZBQ0VCT09LIjoiZGlzYWJsZWQiLCJUV0lUVEVSIjoiZGlzYWJsZWQiLCJSRURESVQiOiJkaXNhYmxlZCIsIlBJTlRFUkVTVCI6ImRpc2FibGVkIiwiSU5TVEFHUkFNIjoiZGlzYWJsZWQiLCJMSU5LRURJTiI6ImRpc2FibGVkIiwiQ09ORklHIjoiZGlzYWJsZWQifSwidmVyc2lvbiI6IjIuMC4yMiIsInNjb3JlIjoyMDAyMn1d"
    style=""
    data-new-gr-c-s-check-loaded="14.1235.0"
    data-gr-ext-installed=""
  >
    <div class="scrapbook-bg" bis_skin_checked="1"></div>
    <div class="confetti" id="confetti-container" bis_skin_checked="1">
      <div
        class="confetti-piece"
        style="
          left: 73.1vw;
          width: 9.78315px;
          height: 18.7823px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(81.4032deg);
          animation: 5.94212s ease-in 3.30796s infinite normal none running
            floatDown;
          opacity: 0.0224759;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 4.12838vw;
          width: 14.746px;
          height: 12.5621px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(301.771deg);
          animation: 4.76039s ease-in 2.59294s infinite normal none running
            floatDown;
          opacity: 0.122713;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 26.2592vw;
          width: 18.4553px;
          height: 7.95549px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(277.529deg);
          animation: 5.06463s ease-in 3.73723s infinite normal none running
            floatDown;
          opacity: 0.739092;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 28.6426vw;
          width: 7.24178px;
          height: 7.48802px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(318.371deg);
          animation: 4.60723s ease-in 3.63231s infinite normal none running
            floatDown;
          opacity: 0.452674;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 2.16337vw;
          width: 10.6397px;
          height: 10.8508px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(133.538deg);
          animation: 3.0797s ease-in 1.75742s infinite normal none running
            floatDown;
          opacity: 0.946169;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 56.0123vw;
          width: 10.0958px;
          height: 7.84893px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(232.099deg);
          animation: 4.2071s ease-in 3.50317s infinite normal none running
            floatDown;
          opacity: 0.00925038;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 62.6152vw;
          width: 14.1269px;
          height: 10.4152px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(67.9223deg);
          animation: 3.06907s ease-in 2.55745s infinite normal none running
            floatDown;
          opacity: 0.762482;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 26.6701vw;
          width: 13.9271px;
          height: 10.2823px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(356.706deg);
          animation: 3.06903s ease-in 2.71125s infinite normal none running
            floatDown;
          opacity: 0.423462;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 37.6885vw;
          width: 15.1486px;
          height: 8.14025px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(75.6686deg);
          animation: 5.60874s ease-in 4.05942s infinite normal none running
            floatDown;
          opacity: 0.449172;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 97.4326vw;
          width: 7.97111px;
          height: 6.96394px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(120.069deg);
          animation: 3.50148s ease-in 2.72675s infinite normal none running
            floatDown;
          opacity: 0.0830528;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 83.3442vw;
          width: 9.2184px;
          height: 10.0451px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(67.9596deg);
          animation: 3.9124s ease-in 1.32073s infinite normal none running
            floatDown;
          opacity: 0.146468;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 72.8882vw;
          width: 10.3275px;
          height: 13.0359px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(238.08deg);
          animation: 4.85031s ease-in 3.71036s infinite normal none running
            floatDown;
          opacity: 0.727033;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 49.8868vw;
          width: 12.935px;
          height: 5.16902px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(168.969deg);
          animation: 5.6766s ease-in 0.65523s infinite normal none running
            floatDown;
          opacity: 0.767117;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 46.718vw;
          width: 11.9517px;
          height: 18.8953px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(345.671deg);
          animation: 5.19626s ease-in 0.76849s infinite normal none running
            floatDown;
          opacity: 0.124745;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 93.7297vw;
          width: 11.8522px;
          height: 8.16429px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(234deg);
          animation: 3.43518s ease-in 2.763s infinite normal none running
            floatDown;
          opacity: 0.924708;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 79.0133vw;
          width: 18.1939px;
          height: 13.7691px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(290.821deg);
          animation: 3.68365s ease-in 3.51232s infinite normal none running
            floatDown;
          opacity: 0.840167;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 54.9456vw;
          width: 7.85912px;
          height: 19.6704px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(194.418deg);
          animation: 5.61562s ease-in 1.12188s infinite normal none running
            floatDown;
          opacity: 0.0479268;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 42.131vw;
          width: 15.7556px;
          height: 14.4003px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(151.134deg);
          animation: 3.55548s ease-in 1.51912s infinite normal none running
            floatDown;
          opacity: 0.546164;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 8.13716vw;
          width: 14.2264px;
          height: 6.78976px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(201.071deg);
          animation: 5.93845s ease-in 4.01238s infinite normal none running
            floatDown;
          opacity: 0.243765;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 57.5909vw;
          width: 16.1395px;
          height: 6.46945px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(85.8685deg);
          animation: 3.05253s ease-in 0.00868036s infinite normal none running
            floatDown;
          opacity: 0.87644;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 23.6365vw;
          width: 14.699px;
          height: 14.8872px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(122.532deg);
          animation: 4.43254s ease-in 3.52884s infinite normal none running
            floatDown;
          opacity: 0.929462;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 11.2389vw;
          width: 15.4876px;
          height: 9.44995px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(323.236deg);
          animation: 5.83716s ease-in 1.35885s infinite normal none running
            floatDown;
          opacity: 0.962824;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 71.1658vw;
          width: 15.1594px;
          height: 15.9886px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(19.4279deg);
          animation: 5.75139s ease-in 4.1036s infinite normal none running
            floatDown;
          opacity: 0.656226;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 6.31476vw;
          width: 11.585px;
          height: 15.5502px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(159.21deg);
          animation: 4.68337s ease-in 1.15519s infinite normal none running
            floatDown;
          opacity: 0.813592;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 30.825vw;
          width: 12.161px;
          height: 6.74255px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(64.162deg);
          animation: 5.88122s ease-in 1.13431s infinite normal none running
            floatDown;
          opacity: 0.147209;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 33.6038vw;
          width: 12.1706px;
          height: 17.3327px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(303.477deg);
          animation: 5.33848s ease-in 4.86782s infinite normal none running
            floatDown;
          opacity: 0.830581;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 57.8983vw;
          width: 15.5981px;
          height: 9.43348px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(186.682deg);
          animation: 5.37946s ease-in 4.42348s infinite normal none running
            floatDown;
          opacity: 0.426087;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 7.09568vw;
          width: 18.9405px;
          height: 13.7397px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(60.3407deg);
          animation: 4.3027s ease-in 3.5341s infinite normal none running
            floatDown;
          opacity: 0.0282678;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 63.5512vw;
          width: 12.8592px;
          height: 10.4241px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(208.008deg);
          animation: 4.77944s ease-in 0.307176s infinite normal none running
            floatDown;
          opacity: 0.851718;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 87.0631vw;
          width: 5.06846px;
          height: 19.7252px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(164.14deg);
          animation: 4.95883s ease-in 2.59697s infinite normal none running
            floatDown;
          opacity: 0.528139;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 35.6563vw;
          width: 15.7445px;
          height: 19.9598px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(261.852deg);
          animation: 3.97959s ease-in 4.66754s infinite normal none running
            floatDown;
          opacity: 0.265806;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 33.0908vw;
          width: 7.79843px;
          height: 6.01501px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(191.569deg);
          animation: 5.85621s ease-in 4.30377s infinite normal none running
            floatDown;
          opacity: 0.614928;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 80.4586vw;
          width: 12.4072px;
          height: 5.98401px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(206.771deg);
          animation: 3.99829s ease-in 4.86004s infinite normal none running
            floatDown;
          opacity: 0.557495;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 25.2887vw;
          width: 14.4871px;
          height: 5.55542px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(22.7743deg);
          animation: 5.5517s ease-in 0.574294s infinite normal none running
            floatDown;
          opacity: 0.287445;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 90.5748vw;
          width: 9.98141px;
          height: 16.9506px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(172.315deg);
          animation: 3.013s ease-in 2.87918s infinite normal none running
            floatDown;
          opacity: 0.137297;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 41.3232vw;
          width: 10.8489px;
          height: 19.9915px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(73.4611deg);
          animation: 3.64971s ease-in 4.72105s infinite normal none running
            floatDown;
          opacity: 0.221861;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 61.1045vw;
          width: 12.1401px;
          height: 5.35911px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(279.369deg);
          animation: 5.80783s ease-in 4.32747s infinite normal none running
            floatDown;
          opacity: 0.858473;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 27.9993vw;
          width: 12.1852px;
          height: 14.8465px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(344.479deg);
          animation: 3.40976s ease-in 2.56924s infinite normal none running
            floatDown;
          opacity: 0.0103277;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 61.3057vw;
          width: 6.9263px;
          height: 18.1413px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(273.923deg);
          animation: 5.36741s ease-in 2.31404s infinite normal none running
            floatDown;
          opacity: 0.921428;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 95.6705vw;
          width: 10.9112px;
          height: 17.0662px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(301.856deg);
          animation: 5.29764s ease-in 3.85773s infinite normal none running
            floatDown;
          opacity: 0.712733;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 65.464vw;
          width: 5.32722px;
          height: 15.6436px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(66.1388deg);
          animation: 4.32017s ease-in 1.61717s infinite normal none running
            floatDown;
          opacity: 0.395134;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 53.7672vw;
          width: 14.6347px;
          height: 10.1722px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(290.651deg);
          animation: 3.0858s ease-in 3.81976s infinite normal none running
            floatDown;
          opacity: 0.547282;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 7.56373vw;
          width: 17.5348px;
          height: 12.5323px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(6.4635deg);
          animation: 3.02163s ease-in 2.1126s infinite normal none running
            floatDown;
          opacity: 0.904226;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 39.2924vw;
          width: 14.9889px;
          height: 9.97417px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(23.3574deg);
          animation: 4.38434s ease-in 1.91331s infinite normal none running
            floatDown;
          opacity: 0.516434;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 43.8031vw;
          width: 17.5543px;
          height: 16.8167px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(232.939deg);
          animation: 5.35893s ease-in 2.52289s infinite normal none running
            floatDown;
          opacity: 0.397675;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 42.2318vw;
          width: 7.40107px;
          height: 6.11769px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(304.038deg);
          animation: 3.25828s ease-in 3.82454s infinite normal none running
            floatDown;
          opacity: 0.720027;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 26.2537vw;
          width: 10.4408px;
          height: 9.02143px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(6.88504deg);
          animation: 3.53114s ease-in 3.63555s infinite normal none running
            floatDown;
          opacity: 0.0279151;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 35.8246vw;
          width: 17.3367px;
          height: 15.7342px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(65.4346deg);
          animation: 4.60844s ease-in 1.97799s infinite normal none running
            floatDown;
          opacity: 0.362549;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 52.514vw;
          width: 8.14828px;
          height: 17.1377px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(261.078deg);
          animation: 4.57598s ease-in 0.962508s infinite normal none running
            floatDown;
          opacity: 0.524825;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 83.8503vw;
          width: 12.2358px;
          height: 18.7118px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(138.632deg);
          animation: 4.27975s ease-in 3.04347s infinite normal none running
            floatDown;
          opacity: 0.475791;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 69.2992vw;
          width: 7.19083px;
          height: 18.0125px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(122.267deg);
          animation: 5.21057s ease-in 3.45s infinite normal none running
            floatDown;
          opacity: 0.364632;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 31.7175vw;
          width: 5.88381px;
          height: 6.11214px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(35.0362deg);
          animation: 4.93774s ease-in 2.29683s infinite normal none running
            floatDown;
          opacity: 0.298295;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 13.4873vw;
          width: 11.6782px;
          height: 7.55964px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(143.19deg);
          animation: 4.26533s ease-in 1.79918s infinite normal none running
            floatDown;
          opacity: 0.0462625;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 52.6892vw;
          width: 11.5826px;
          height: 9.53958px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(114.864deg);
          animation: 4.42442s ease-in 2.1513s infinite normal none running
            floatDown;
          opacity: 0.697792;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 56.136vw;
          width: 11.4951px;
          height: 16.8441px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(351.763deg);
          animation: 4.55834s ease-in 4.98144s infinite normal none running
            floatDown;
          opacity: 0.850251;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 37.565vw;
          width: 17.2574px;
          height: 9.23746px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(321.854deg);
          animation: 3.30071s ease-in 3.01744s infinite normal none running
            floatDown;
          opacity: 0.520483;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 61.8823vw;
          width: 6.78213px;
          height: 12.8773px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(255.865deg);
          animation: 5.1133s ease-in 3.47442s infinite normal none running
            floatDown;
          opacity: 0.546561;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 36.1642vw;
          width: 11.9359px;
          height: 8.98283px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(232.476deg);
          animation: 4.80283s ease-in 4.75377s infinite normal none running
            floatDown;
          opacity: 0.721584;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 21.5208vw;
          width: 19.9502px;
          height: 6.49865px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(293.374deg);
          animation: 5.59744s ease-in 3.79145s infinite normal none running
            floatDown;
          opacity: 0.653756;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 69.2414vw;
          width: 10.2398px;
          height: 15.1908px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(220.433deg);
          animation: 5.92729s ease-in 3.13514s infinite normal none running
            floatDown;
          opacity: 0.244635;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 6.63052vw;
          width: 13.2007px;
          height: 12.8513px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(250.442deg);
          animation: 4.91956s ease-in 3.97438s infinite normal none running
            floatDown;
          opacity: 0.54279;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 9.16956vw;
          width: 15.7467px;
          height: 13.0183px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(193.042deg);
          animation: 4.56643s ease-in 3.63572s infinite normal none running
            floatDown;
          opacity: 0.251374;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 76.6987vw;
          width: 19.9809px;
          height: 7.82303px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(200.5deg);
          animation: 5.47394s ease-in 1.44073s infinite normal none running
            floatDown;
          opacity: 0.00114889;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 79.0438vw;
          width: 16.1735px;
          height: 16.8908px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(8.80962deg);
          animation: 3.11684s ease-in 3.68671s infinite normal none running
            floatDown;
          opacity: 0.773354;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 97.9065vw;
          width: 9.18204px;
          height: 18.9393px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(53.4943deg);
          animation: 3.17385s ease-in 1.00267s infinite normal none running
            floatDown;
          opacity: 0.420189;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 87.943vw;
          width: 17.3269px;
          height: 15.5701px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(14.231deg);
          animation: 4.6714s ease-in 1.50097s infinite normal none running
            floatDown;
          opacity: 0.92601;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 13.1173vw;
          width: 15.4873px;
          height: 6.67756px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(121.339deg);
          animation: 4.85932s ease-in 4.73983s infinite normal none running
            floatDown;
          opacity: 0.577851;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 43.5068vw;
          width: 16.847px;
          height: 5.67564px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(111.507deg);
          animation: 3.61271s ease-in 4.55325s infinite normal none running
            floatDown;
          opacity: 0.12772;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 84.4726vw;
          width: 14.8207px;
          height: 7.76373px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(240.422deg);
          animation: 5.09905s ease-in 1.68721s infinite normal none running
            floatDown;
          opacity: 0.878254;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 53.8303vw;
          width: 6.93px;
          height: 17.9337px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(355.905deg);
          animation: 3.83341s ease-in 3.12883s infinite normal none running
            floatDown;
          opacity: 0.592749;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 46.2804vw;
          width: 15.3311px;
          height: 5.58709px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(116.893deg);
          animation: 4.5642s ease-in 2.57165s infinite normal none running
            floatDown;
          opacity: 0.770968;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 38.327vw;
          width: 19.5067px;
          height: 11.6118px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(2.55253deg);
          animation: 5.03322s ease-in 2.2676s infinite normal none running
            floatDown;
          opacity: 0.763358;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 73.3235vw;
          width: 11.1225px;
          height: 10.6569px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(11.9532deg);
          animation: 5.8652s ease-in 0.15227s infinite normal none running
            floatDown;
          opacity: 0.11822;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 83.2849vw;
          width: 17.7958px;
          height: 5.60484px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(343.862deg);
          animation: 3.82998s ease-in 3.62465s infinite normal none running
            floatDown;
          opacity: 0.880473;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 20.6849vw;
          width: 15.9113px;
          height: 6.64384px;
          background: rgb(164, 133, 255);
          border-radius: 50%;
          transform: rotate(195.756deg);
          animation: 4.20468s ease-in 1.17806s infinite normal none running
            floatDown;
          opacity: 0.00179009;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 82.0877vw;
          width: 9.25114px;
          height: 11.7249px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(164.464deg);
          animation: 3.62393s ease-in 1.44373s infinite normal none running
            floatDown;
          opacity: 0.888896;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 46.0686vw;
          width: 6.01463px;
          height: 8.91612px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(31.1659deg);
          animation: 3.90445s ease-in 0.804335s infinite normal none running
            floatDown;
          opacity: 0.553058;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 64.7884vw;
          width: 7.33327px;
          height: 11.7574px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(196.222deg);
          animation: 3.3751s ease-in 1.8198s infinite normal none running
            floatDown;
          opacity: 0.715684;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 4.30752vw;
          width: 14.8324px;
          height: 16.5699px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(333.615deg);
          animation: 4.67566s ease-in 2.92412s infinite normal none running
            floatDown;
          opacity: 0.186938;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 84.0766vw;
          width: 17.2702px;
          height: 16.6605px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(170.675deg);
          animation: 5.2991s ease-in 4.7694s infinite normal none running
            floatDown;
          opacity: 0.892295;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 36.879vw;
          width: 13.4543px;
          height: 8.15843px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(201.4deg);
          animation: 3.73535s ease-in 3.9877s infinite normal none running
            floatDown;
          opacity: 0.403594;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 83.4286vw;
          width: 19.5664px;
          height: 16.2509px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(65.9403deg);
          animation: 5.51238s ease-in 0.27089s infinite normal none running
            floatDown;
          opacity: 0.576016;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 41.3386vw;
          width: 19.0621px;
          height: 7.03646px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(356.762deg);
          animation: 3.19825s ease-in 2.18203s infinite normal none running
            floatDown;
          opacity: 0.8313;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 52.4589vw;
          width: 12.862px;
          height: 16.3061px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(266.949deg);
          animation: 3.51142s ease-in 4.89071s infinite normal none running
            floatDown;
          opacity: 0.719471;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 79.2545vw;
          width: 9.61566px;
          height: 11.8442px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(32.9633deg);
          animation: 4.89997s ease-in 2.6514s infinite normal none running
            floatDown;
          opacity: 0.928323;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 97.0602vw;
          width: 19.3502px;
          height: 18.9854px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(303.876deg);
          animation: 5.94298s ease-in 3.86378s infinite normal none running
            floatDown;
          opacity: 0.109694;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 73.4922vw;
          width: 14.5915px;
          height: 7.09818px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(66.3023deg);
          animation: 5.15204s ease-in 4.25145s infinite normal none running
            floatDown;
          opacity: 0.275569;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 18.3269vw;
          width: 13.7096px;
          height: 13.3806px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(82.2743deg);
          animation: 3.03537s ease-in 2.7593s infinite normal none running
            floatDown;
          opacity: 0.596088;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 96.5513vw;
          width: 18.6452px;
          height: 19.6069px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(4.70975deg);
          animation: 5.70019s ease-in 4.52384s infinite normal none running
            floatDown;
          opacity: 0.424846;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 11.0676vw;
          width: 17.9539px;
          height: 18.5551px;
          background: rgb(255, 110, 196);
          border-radius: 0px;
          transform: rotate(298.551deg);
          animation: 5.19101s ease-in 1.17332s infinite normal none running
            floatDown;
          opacity: 0.416368;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 77.652vw;
          width: 14.8759px;
          height: 7.72019px;
          background: rgb(164, 133, 255);
          border-radius: 0px;
          transform: rotate(151.391deg);
          animation: 5.49316s ease-in 1.2387s infinite normal none running
            floatDown;
          opacity: 0.950981;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 54.3666vw;
          width: 7.3186px;
          height: 7.39366px;
          background: rgb(193, 117, 255);
          border-radius: 0px;
          transform: rotate(103.761deg);
          animation: 5.12622s ease-in 3.66726s infinite normal none running
            floatDown;
          opacity: 0.925698;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 13.6579vw;
          width: 7.14266px;
          height: 12.2269px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(234.872deg);
          animation: 4.75716s ease-in 3.55536s infinite normal none running
            floatDown;
          opacity: 0.0725305;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 68.3146vw;
          width: 15.0143px;
          height: 16.6833px;
          background: rgb(117, 198, 255);
          border-radius: 50%;
          transform: rotate(47.1343deg);
          animation: 4.60641s ease-in 0.59763s infinite normal none running
            floatDown;
          opacity: 0.134973;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 44.6888vw;
          width: 6.97969px;
          height: 8.90744px;
          background: rgb(117, 198, 255);
          border-radius: 0px;
          transform: rotate(347.456deg);
          animation: 5.98991s ease-in 4.04752s infinite normal none running
            floatDown;
          opacity: 0.0987399;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 30.1479vw;
          width: 5.05605px;
          height: 16.3447px;
          background: rgb(255, 78, 145);
          border-radius: 50%;
          transform: rotate(137.902deg);
          animation: 5.28565s ease-in 0.850673s infinite normal none running
            floatDown;
          opacity: 0.154908;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 97.8177vw;
          width: 6.92732px;
          height: 19.2302px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(208.058deg);
          animation: 5.16823s ease-in 3.66323s infinite normal none running
            floatDown;
          opacity: 0.782797;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 42.2545vw;
          width: 6.34008px;
          height: 15.4058px;
          background: rgb(193, 117, 255);
          border-radius: 50%;
          transform: rotate(61.1505deg);
          animation: 4.83429s ease-in 4.03558s infinite normal none running
            floatDown;
          opacity: 0.355819;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 84.6128vw;
          width: 19.1075px;
          height: 7.77213px;
          background: rgb(255, 78, 145);
          border-radius: 0px;
          transform: rotate(112.072deg);
          animation: 5.5424s ease-in 2.76759s infinite normal none running
            floatDown;
          opacity: 0.528773;
        "
        bis_skin_checked="1"
      ></div>
      <div
        class="confetti-piece"
        style="
          left: 19.6256vw;
          width: 7.95737px;
          height: 7.00475px;
          background: rgb(255, 110, 196);
          border-radius: 50%;
          transform: rotate(71.8279deg);
          animation: 3.74802s ease-in 4.00686s infinite normal none running
            floatDown;
          opacity: 0.189684;
        "
        bis_skin_checked="1"
      ></div>
    </div>

    <!-- Balloons -->
    <div
      class="balloon"
      style="left: 10%; animation-duration: 18s"
      bis_skin_checked="1"
    ></div>
    <div
      class="balloon"
      style="left: 20%; animation-duration: 15s; animation-delay: 2s"
      bis_skin_checked="1"
    ></div>
    <div
      class="balloon"
      style="left: 70%; animation-duration: 20s; animation-delay: 5s"
      bis_skin_checked="1"
    ></div>
    <div
      class="balloon"
      style="left: 85%; animation-duration: 17s; animation-delay: 1s"
      bis_skin_checked="1"
    ></div>
    <div
      class="balloon"
      style="left: 40%; animation-duration: 22s; animation-delay: 7s"
      bis_skin_checked="1"
    ></div>

    <!-- Decorative Stickers -->
    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23ff6ec4' /%3E%3Ctext x='50' y='65' font-family='Arial' font-size='40' text-anchor='middle' fill='white'%3E✨%3C/text%3E%3C/svg%3E"
      class="sticker sticker1"
      alt="Decorative sticker"
      style="
        translate: none;
        rotate: none;
        scale: none;
        transform: translate3d(0px, 0px, 0px) rotate(-6.7813deg);
      "
    />

    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23a485ff' /%3E%3Ctext x='50' y='65' font-family='Arial' font-size='40' text-anchor='middle' fill='white'%3E♥%3C/text%3E%3C/svg%3E"
      class="sticker sticker2"
      alt="Decorative sticker"
      style="
        translate: none;
        rotate: none;
        scale: none;
        transform: translate3d(0px, 0px, 0px) rotate(3.9802deg);
      "
    />

    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23ff4e91' /%3E%3Ctext x='50' y='65' font-family='Arial' font-size='40' text-anchor='middle' fill='white'%3E★%3C/text%3E%3C/svg%3E"
      class="sticker sticker3"
      alt="Decorative sticker"
      style="
        translate: none;
        rotate: none;
        scale: none;
        transform: translate3d(0px, 0px, 0px) rotate(0.0085deg);
      "
    />

    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23c175ff' d='M50 0 L75 25 L100 0 L75 50 L100 100 L50 75 L0 100 L25 50 L0 0 L25 25 Z' /%3E%3C/svg%3E"
      class="sticker sticker4"
      alt="Decorative sticker"
      style="
        translate: none;
        rotate: none;
        scale: none;
        transform: translate3d(0px, 0px, 0px) rotate(9.2246deg);
      "
    />

    <div class="memory-lane-container" bis_skin_checked="1">
      <div
        class="header"
        style="
          translate: none;
          rotate: none;
          scale: none;
          opacity: 1;
          transform: translate(0px, -0.0214px) rotate(0.01089deg);
        "
        bis_skin_checked="1"
      >
        <h1>Pachi's Cloesest One's 💜</h1>
        <p>
          Peoples who love you the most.May god bless you with all the happiness in this world.
          ✨💖
        </p>
      </div>

      <div class="slideshow-controls" style="opacity: 1" bis_skin_checked="1">
        <button id="startSlideshow" class="btn" style="display: flex">
          <span>▶ Start Slideshow</span>
        </button>
        <button id="pauseSlideshow" class="btn" style="display: none">
          <span>⏸ Pause Slideshow</span>
        </button>
      </div>

      <div class="gallery-container" bis_skin_checked="1">
        <div class="gallery" id="memoryGallery" bis_skin_checked="1">
          <!-- Images will be dynamically loaded here from JavaScript -->
        </div>
      </div>

      <div class="navigation-buttons"
        style="
          translate: none;
          rotate: none;
          scale: none;
          opacity: 1;
          transform: translate(0px, 0px);
        "
        bis_skin_checked="1"
      >
        <button id="backButton" class="btn">
          <span>← Back to Welcome</span>
        </button>
        <button id="nextButton" class="btn">
          <span>✨ Next Surprise! ✨</span>
        </button>
      </div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/ScrollTrigger.min.js"></script>

    <script>
      // Register ScrollTrigger plugin
      gsap.registerPlugin(ScrollTrigger);

      // Memory data - replace placeholder images with your actual images and add your captions
      const memories = [
        { image: "photo/site2_1.png", caption: "Cutest photo of you in sari ", isGif: false, rotationAngle: -2, emoji: "🌊" },
        { image: "photo/site2_2.png", caption: "Ye Dress nhi li but looking good in this Dress ", isGif: false, rotationAngle: 3, emoji: "🌅" },
        { image: "photo/site2_3.png", caption: "Ye To Trending photo chal rha hai tere birthday pr ", isGif: false, rotationAngle: -1, emoji: "🚗" },
        { image: "photo/site2_4.png", caption: "Sari UUUUFFFFFF!!!!! Acchi lg rhi thi us din ", isGif: false, rotationAngle: 2, emoji: "🍕" },
        { image: "photo/site2_5.png", caption: "Teri Best Friend Aishwarya ki TRF se Happy Wala Birthday ", isGif: false, rotationAngle: -3, emoji: "🏕️" },
        { image: "photo/site2_6.png", caption: "Teri aur ek Best Friend Sejal ki TRF se Happy Wala Birthday ", isGif: false, rotationAngle: 1, emoji: "🎵" },
        { image: "photo/site2_7.png", caption: "Vaishnavi ke trf se bhi happy wala birthday ", isGif: false, rotationAngle: -2, emoji: "🏰" },
        { image: "photo/site2_8.png", caption: "Bhai ke trf se bhi happy wala birthday Maaf kr de bichare ko ", isGif: false, rotationAngle: 2, emoji: "🏖️" },
        { image: "photo/site2_9.png", caption: "Teri Pasodan Khushi ke trf se bhi happpy wala birthday ", isGif: false, rotationAngle: -1, emoji: "💕" },
        { image: "photo/site2_10.png", caption: "Ishi bai ka bhi wish aaya hai Happy birthday Pachi bolke", isGif: false, rotationAngle: 3, emoji: "🎂" },
        { image: "photo/site2_11.png", caption: "Sundar", isGif: false, rotationAngle: -2, emoji: "🌟" },
        { image: "photo/site2_12.png", caption: "Akansha Tai ke trf se Happy Birthday Pachi ", isGif: false, rotationAngle: 1, emoji: "✨" },
        { image: "photo/site2_13.png", caption: "Mummy ke trf se Happy Birthday Pachi ", isGif: false, rotationAngle: -1, emoji: "💖" },
        { image: "photo/site2_14.jpeg", caption: "Aji ke trf se Happy Birthday Pachi ", isGif: false, rotationAngle: 2, emoji: "🌺" },
        { image: "photo/site2_15.jpeg", caption: "Meri trf se Happy Birthday Pachi", isGif: false, rotationAngle: -3, emoji: "🌷" },
        { image: "photo/site2_16.jpeg", caption: "Virtual Cake cutting smjh le ", isGif: false, rotationAngle: 1, emoji: "🌸" },
        { image: "photo/site2_17.png", caption: "Looking Beatiful cutiepie ", isGif: false, rotationAngle: -2, emoji: "🌻" },
        { image: "photo/site2_18.jpeg", caption: "💕🎂 ", isGif: false, rotationAngle: 2, emoji: "🌼" },
        { image: "photo/site2_19.jpeg", caption: "Unforgettable Day ", isGif: false, rotationAngle: -1, emoji: "💐" },
        { image: "photo/site2_20.jpeg", caption: "Bestiee Ka last wish once again Happy Birthday ", isGif: false, rotationAngle: 3, emoji: "🍀" }
      ];

      // Create confetti elements
      function createConfetti() {
        const confettiContainer = document.getElementById("confetti-container");
        const colors = ["#ff6ec4", "#a485ff", "#ff4e91", "#c175ff", "#75c6ff"];

        for (let i = 0; i < 100; i++) {
          const confetti = document.createElement("div");
          confetti.className = "confetti-piece";

          // Random styles
          confetti.style.left = Math.random() * 100 + "vw";
          confetti.style.width = Math.random() * 15 + 5 + "px";
          confetti.style.height = Math.random() * 15 + 5 + "px";
          confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];
          confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
          confetti.style.transform = \`rotate(\${Math.random() * 360}deg)\`;

          // Animation
          const duration = Math.random() * 3 + 3;
          const delay = Math.random() * 5;

          confetti.style.animation = \`floatDown \${duration}s ease-in \${delay}s infinite\`;
          confetti.style.opacity = Math.random();

          confettiContainer.appendChild(confetti);
        }
      }

      document.addEventListener("DOMContentLoaded", function () {
        createConfetti();

        const galleryElement = document.getElementById("memoryGallery");
        const startSlideshowBtn = document.getElementById("startSlideshow");
        const pauseSlideshowBtn = document.getElementById("pauseSlideshow");
        const backButton = document.getElementById("backButton");
        const nextButton = document.getElementById("nextButton");

        let slideshowInterval;
        let currentSlide = 0;

        // Generate memory cards
        memories.forEach((memory, index) => {
          const memoryCard = document.createElement("div");
          memoryCard.className = "memory-card";
          memoryCard.style.setProperty(
            "--rotate",
            \`\${memory.rotationAngle}deg\`
          );

          const tapeElement = document.createElement("div");
          tapeElement.className = "card-tape";
          tapeElement.style.setProperty(
            "--rotate",
            \`\${memory.rotationAngle * 2}deg\`
          );

          const imgElement = document.createElement("img");
          imgElement.className = "memory-img";
          imgElement.src = memory.image;
          imgElement.alt = \`Memory \${index + 1}\`;

          const captionElement = document.createElement("div");
          captionElement.className = "memory-caption";
          captionElement.textContent = memory.caption;

          const stickerElement = document.createElement("div");
          stickerElement.className = "card-sticker";
          stickerElement.innerHTML = \`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="50" fill="#ff6ec4" />
                    <text x="50" y="65" font-family="Arial" font-size="40" text-anchor="middle" fill="white">\${memory.emoji}</text>
                </svg>\`;

          memoryCard.appendChild(tapeElement);
          memoryCard.appendChild(imgElement);
          memoryCard.appendChild(captionElement);
          memoryCard.appendChild(stickerElement);
          galleryElement.appendChild(memoryCard);
        });

        // Make slideshow controls visible
        document.querySelector(".slideshow-controls").style.opacity = "1";

        // Intersection Observer to animate cards as they enter viewport
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );

        // Observe all memory cards
        document.querySelectorAll(".memory-card").forEach((card) => {
          observer.observe(card);

          // Add animation delay for staggered effect
          const index = Array.from(galleryElement.children).indexOf(card);
          card.style.animationDelay = \`\${0.1 * index}s\`;

          // Make all cards visible initially
          setTimeout(() => {
            card.classList.add("visible");
          }, 500 + index * 150);
        });

        // Fixed slideshow functionality
        function startSlideshow() {
          startSlideshowBtn.style.display = "none";
          pauseSlideshowBtn.style.display = "flex";

          // Clear any existing interval to avoid multiple slideshows
          if (slideshowInterval) {
            clearInterval(slideshowInterval);
          }

          slideshowInterval = setInterval(() => {
            // Move to next slide
            currentSlide = (currentSlide + 1) % memories.length;

            // Calculate the scroll position of the current slide
            const cards = galleryElement.querySelectorAll(".memory-card");
            if (cards && cards.length > 0 && cards[currentSlide]) {
              const cardRect = cards[currentSlide].getBoundingClientRect();
              const galleryRect = galleryElement.getBoundingClientRect();

              // Scroll to center the current card
              galleryElement.scrollTo({
                left:
                  cards[currentSlide].offsetLeft -
                  galleryRect.width / 2 +
                  cardRect.width / 2,
                behavior: "smooth",
              });
            }
          }, 2000); // Change slide every 3 seconds
        }

        function pauseSlideshow() {
          pauseSlideshowBtn.style.display = "none";
          startSlideshowBtn.style.display = "flex";

          // Clear interval to stop slideshow
          if (slideshowInterval) {
            clearInterval(slideshowInterval);
            slideshowInterval = null;
          }
        }

        // Event listeners for slideshow controls
        startSlideshowBtn.addEventListener("click", startSlideshow);
        pauseSlideshowBtn.addEventListener("click", pauseSlideshow);

        // Event listeners for navigation buttons
        backButton.addEventListener("click", function () {
          window.location.href = "index.html"; // Adjust this to your welcome page URL
        });

        nextButton.addEventListener("click", function () {
          window.parent.loadPage("site2_cake"); // Adjust this to your next surprise page URL
        });

        // Scroll animations with GSAP
        gsap.from(".header", {
          duration: 1,
          y: -50,
          opacity: 0,
          ease: "back.out(1.7)",
        });

        gsap.from(".navigation-buttons", {
          duration: 1,
          y: 50,
          opacity: 0,
          delay: 0.5,
          ease: "power3.out",
        });

        // Add animation to stickers
        gsap.utils.toArray(".sticker").forEach((sticker) => {
          gsap.to(sticker, {
            rotation: "random(-20, 20)",
            duration: "random(2, 4)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // Create hover effect for memory cards
        document.querySelectorAll(".memory-card").forEach((card) => {
          card.addEventListener("mouseenter", function () {
            gsap.to(this, {
              scale: 1.05,
              boxShadow: "0 15px 35px rgba(255, 105, 180, 0.5)",
              duration: 0.3,
            });
          });

          card.addEventListener("mouseleave", function () {
            gsap.to(this, {
              scale: 1,
              boxShadow: "0 10px 25px rgba(255, 105, 180, 0.3)",
              duration: 0.3,
            });
          });
        });

        // Auto scroll to show the gallery
        setTimeout(() => {
          const galleryContainer = document.querySelector(".gallery-container");
          galleryContainer.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 2000);
      });
    </script>

    <div
      id="loom-companion-mv3"
      ext-id="liecbddmkiiihnedobmlmillhodjkdmb"
      bis_skin_checked="1"
    >
      <div id="shadow-host-companion" bis_skin_checked="1"></div>
    </div>
  </body>
</html>
`,
  "site2_letter": `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>A Special Surprise For You ✨</title>
    <style>
        /* Base Styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #f8e1f4, #e0c3f7, #c2e6ff);
            background-size: 400% 400%;
            animation: gradientBackground 15s ease infinite;
            min-height: 100vh;
            overflow-x: hidden;
            position: relative;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            position: relative;
            z-index: 10;
            opacity: 0;
            transform: translateY(20px);
            animation: fadeIn 3s forwards 0.5s;
        }

        /* Header Styles */
        header {
            text-align: center;
            margin-bottom: 40px;
            position: relative;
        }

        h1 {
            font-size: 2.5rem;
            color: #6a4c93;
            margin-bottom: 15px;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
        }

        /* Letter Section */
        .letter-container {
            background: rgba(255, 255, 255, 0.7);
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 0 20px rgba(106, 76, 147, 0.3);
            margin-bottom: 40px;
            position: relative;
            overflow: hidden;
        }

        .letter-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            border-radius: 20px;
            box-shadow: inset 0 0 15px rgba(255, 215, 232, 0.7);
            pointer-events: none;
            z-index: 1;
        }

        .letter {
            font-size: 1.2rem;
            line-height: 1.6;
            color: #333;
            position: relative;
            z-index: 2;
            min-height: 200px;
        }

        .video-container {
            display: none;
            position: relative;
            width: 100%;
            padding-top: 56.25%; /* 16:9 Aspect Ratio */
            margin-bottom: 40px;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 0 20px rgba(106, 76, 147, 0.3), 0 0 30px rgba(255, 215, 232, 0.5);
        }

        .video-container iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
        }

        /* Surprise Button */
        .surprise-button-container {
            text-align: center;
            margin: 30px 0;
            position: relative;
        }

        .surprise-button {
            background: linear-gradient(45deg, #ff9a9e, #fad0c4, #fad0c4, #a18cd1);
            background-size: 300% 300%;
            animation: gradientButton 5s ease infinite;
            color: white;
            font-size: 1.5rem;
            font-weight: bold;
            padding: 15px 40px;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(161, 140, 209, 0.5);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
            z-index: 2;
        }

        .surprise-button::before {
            content: '';
            position: absolute;
            top: -5px;
            left: -5px;
            right: -5px;
            bottom: -5px;
            border-radius: 55px;
            background: linear-gradient(45deg, #ffccf9, #b28cff, #b28cff, #9cecff);
            background-size: 300% 300%;
            animation: gradientButton 5s ease infinite;
            z-index: -1;
            opacity: 0.6;
            filter: blur(8px);
        }

        .surprise-button:hover {
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 25px rgba(161, 140, 209, 0.7);
        }

        .surprise-button:active {
            transform: translateY(1px);
        }

        /* Surprise Modal */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }

        .modal {
            background: white;
            width: 90%;
            max-width: 600px;
            border-radius: 20px;
            padding: 30px;
            position: relative;
            transform: scale(0.8);
            transition: all 0.3s ease;
            box-shadow: 0 0 30px rgba(255, 215, 232, 0.8);
            text-align: center;
        }

        .modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .modal-overlay.active .modal {
            transform: scale(1);
        }

        .modal-header {
            margin-bottom: 20px;
        }

        .modal-body {
            margin-bottom: 30px;
        }

        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            font-size: 24px;
            color: #6a4c93;
            background: none;
            border: none;
            cursor: pointer;
        }

        /* Playlist Styling */
        .playlist {
            background: rgba(255, 255, 255, 0.9);
            border-radius: 15px;
            padding: 20px;
            max-height: 300px;
            overflow-y: auto;
        }

        .playlist-item {
            display: flex;
            align-items: center;
            margin-bottom: 10px;
            padding: 10px;
            border-radius: 10px;
            background: rgba(240, 240, 255, 0.7);
            transition: all 0.2s ease;
        }

        .playlist-item:hover {
            background: rgba(225, 225, 255, 0.9);
            transform: translateX(5px);
        }

        .playlist-item img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            margin-right: 15px;
            object-fit: cover;
        }

        .playlist-item-info {
            flex-grow: 1;
            text-align: left;
        }

        .playlist-item-title {
            font-weight: bold;
            color: #6a4c93;
        }

        .playlist-item-artist {
            font-size: 0.9rem;
            color: #888;
        }

        .playlist-item-play {
            background: none;
            border: none;
            color: #6a4c93;
            cursor: pointer;
            font-size: 1.2rem;
        }

        /* Back Button */
        .back-button {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 20px;
            background: rgba(255, 255, 255, 0.7);
            border: 2px solid #6a4c93;
            color: #6a4c93;
            border-radius: 30px;
            text-decoration: none;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .back-button:hover {
            background: #6a4c93;
            color: white;
        }

        /* Floating Elements */
        .floating-element {
            position: absolute;
            pointer-events: none;
            opacity: 0.7;
            z-index: 1;
            animation-name: float;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
            animation-direction: alternate;
        }

        /* Music Controls */
        .music-controls {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 100;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            justify-content: center;
            align-items: center;
            box-shadow: 0 0 10px rgba(106, 76, 147, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .music-controls:hover {
            transform: scale(1.1);
        }

        .music-controls i {
            color: #6a4c93;
            font-size: 24px;
        }

        /* Animations */
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes gradientBackground {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }

        @keyframes gradientButton {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }

        @keyframes float {
            0% {
                transform: translateY(0) rotate(0deg);
            }
            100% {
                transform: translateY(-20px) rotate(5deg);
            }
        }

        /* Cursor Effect */
        .cursor-effect {
            position: absolute;
            width: 15px;
            height: 15px;
            border-radius: 50%;
            background: rgba(255, 182, 193, 0.7);
            pointer-events: none;
            z-index: 1000;
            transform: translate(-50%, -50%);
            transition: opacity 0.5s ease;
            opacity: 0;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            h1 {
                font-size: 2rem;
            }

            .container {
                padding: 15px;
            }

            .letter-container {
                padding: 20px;
            }

            .letter {
                font-size: 1rem;
            }

            .surprise-button {
                font-size: 1.2rem;
                padding: 12px 30px;
            }

            .floating-element {
                max-width: 40px;
                max-height: 40px;
            }
        }
    </style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>For My Dearest Friend ❤️</h1>
        </header>

        <div class="letter-container">
            <div class="letter" id="typed-text"></div>
        </div>

        <div class="video-container" id="video-message">
            <!-- Replace with your video embed code -->
            <iframe src="about:blank" frameborder="0" allowfullscreen></iframe>
        </div>

        <div class="surprise-button-container">
            <button class="surprise-button" id="surprise-button">
                Click for a Surprise! 🎁
            </button>
        </div>

        <div class="navigation">
            <a href="#" onclick="window.parent.loadPage('site2_cake'); return false;" class="back-button">
                <i class="fas fa-arrow-left"></i> Back to Birthday Cake
            </a>
        </div>
    </div>

    <!-- Modal for Surprise -->
    <div class="modal-overlay" id="modal-overlay">
        <div class="modal">
            <button class="modal-close" id="modal-close">×</button>
            <div class="modal-header">
                <h2>🎉 Your Special Surprise! 🎉</h2>
            </div>
            <div class="modal-body">
                <div class="playlist">
                    <h3 style="margin-bottom: 15px;">Songs That Remind Me of Us 💕</h3>
                    <div class="playlist-item">
                        <img src="photo/site2_3.png" alt="Song cover">
                        <div class="playlist-item-info">
                            <div class="playlist-item-title">Shiddat Title Track</div>
                            <div class="playlist-item-artist">Manan Bhardwaj</div>
                        </div>
                        <button class="playlist-item-play"><i class="fas fa-play"></i></button>
                    </div>
                    <div class="playlist-item">
                        <img src="photo/site2_1.png" alt="Song cover">
                        <div class="playlist-item-info">
                            <div class="playlist-item-title">Tujhe Kitna Chahne Lage</div>
                            <div class="playlist-item-artist">Arijit Singh</div>
                        </div>
                        <button class="playlist-item-play"><i class="fas fa-play"></i></button>
                    </div>
                    <div class="playlist-item">
                        <img src="photo/site2_6.png" alt="Song cover">
                        <div class="playlist-item-info">
                            <div class="playlist-item-title">Bekhayali</div>
                            <div class="playlist-item-artist">Sachet Tandon</div>
                        </div>
                        <button class="playlist-item-play"><i class="fas fa-play"></i></button>
                    </div>
                    <div class="playlist-item">
                        <img src="photo/site2_2.png" alt="Song cover">
                        <div class="playlist-item-info">
                            <div class="playlist-item-title">Jug Jug Jeeve</div>
                            <div class="playlist-item-artist">Sachet-Parampara</div>
                        </div>
                        <button class="playlist-item-play"><i class="fas fa-play"></i></button>
                    </div>
                    <div class="playlist-item">
                        <img src="photo/site2_5.png" alt="Song cover">
                        <div class="playlist-item-info">
                            <div class="playlist-item-title">Kaise Hua</div>
                            <div class="playlist-item-artist">Vishal Mishra</div>
                        </div>
                        <button class="playlist-item-play"><i class="fas fa-play"></i></button>
                    </div>
                </div>
                <div style="margin-top: 20px;">
                    <a href="#" download class="back-button" style="background: #ffb6c1; border-color: #ffb6c1; color: white;">
                        <i class="fas fa-download"></i> Download Your Digital Gift
                    </a>
                </div>
            </div>
        </div>
    </div>

    <!-- Music Controls -->
    <div class="music-controls" id="music-toggle">
        <i class="fas fa-volume-mute" id="music-icon"></i>
    </div>

    <!-- Audio Elements -->
    <audio id="click-sound" preload="auto">
        <source src="https://cdn.pixabay.com/download/audio/2021/08/04/audio_bb630cc098.mp3?filename=cute-notification-ringtone-1-173850.mp3" type="audio/mpeg">
    </audio>
    <audio id="background-music" loop>
        <source src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=relaxing-145038.mp3" type="audio/mpeg">
    </audio>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/typed.js/2.0.12/typed.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/canvas-confetti/1.5.1/confetti.browser.min.js"></script>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            // Fade in animation
            setTimeout(() => {
                document.querySelector('.container').style.opacity = 1;
            }, 500);

            // Typewriter effect for letter
            const letterContent = "My dearest friend,\\n\\nAs I sit here thinking about all our memories together, I can't help but smile. From our late-night talks to our spontaneous adventures, you've filled my life with so much joy and laughter. You've been my shoulder to cry on, my partner in crime, and my biggest supporter.\\n\\nOn your special day, I want you to know how grateful I am to have you in my life. You make every day brighter just by being you - kind, funny, and incredibly thoughtful.\\n\\nHappy Birthday to my favorite person in the world! Here's to many more years of friendship, laughter, and creating memories together.\\n\\nWith all my love,\\nChintu ";
            
            new Typed('#typed-text', {
                strings: [letterContent],
                typeSpeed: 30,
                showCursor: true,
                cursorChar: '|',
                onComplete: function() {
                    setTimeout(() => {
                        document.querySelector('.surprise-button').classList.add('animate__animated', 'animate__pulse', 'animate__infinite');
                    }, 1000);
                }
            });

            // Create floating elements
            const floatingElements = [
                { type: 'heart', color: '#ff6b8a', size: '20px' },
                { type: 'heart', color: '#f48fb1', size: '30px' },
                { type: 'star', color: '#ffd54f', size: '25px' },
                { type: 'star', color: '#ffecb3', size: '15px' },
                { type: 'teddy', emoji: '🧸', size: '30px' },
                { type: 'sparkle', emoji: '✨', size: '25px' },
                { type: 'sparkle', emoji: '✨', size: '20px' },
                { type: 'heart', color: '#ff6b8a', size: '25px' },
                { type: 'star', color: '#ffd54f', size: '20px' },
                { type: 'teddy', emoji: '🧸', size: '25px' }
            ];

            floatingElements.forEach((element, index) => {
                createFloatingElement(element, index);
            });

            // Cursor effect
            document.addEventListener('mousemove', createCursorEffect);

            // Surprise button functionality
            const surpriseButton = document.getElementById('surprise-button');
            const modalOverlay = document.getElementById('modal-overlay');
            const modalClose = document.getElementById('modal-close');
            const clickSound = document.getElementById('click-sound');

            surpriseButton.addEventListener('click', function() {
                clickSound.play();
                modalOverlay.classList.add('active');
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            });

            modalClose.addEventListener('click', function() {
                modalOverlay.classList.remove('active');
            });

            // Music controls
            const musicToggle = document.getElementById('music-toggle');
            const musicIcon = document.getElementById('music-icon');
            const backgroundMusic = document.getElementById('background-music');
            let isMusicPlaying = false;

            musicToggle.addEventListener('click', function() {
                if (isMusicPlaying) {
                    backgroundMusic.pause();
                    musicIcon.classList.remove('fa-volume-up');
                    musicIcon.classList.add('fa-volume-mute');
                } else {
                    backgroundMusic.play().catch(e => console.log('Audio play error:', e));
                    musicIcon.classList.remove('fa-volume-mute');
                    musicIcon.classList.add('fa-volume-up');
                }
                isMusicPlaying = !isMusicPlaying;
            });

            // Helper Functions
            function createFloatingElement(element, index) {
                const floatingElement = document.createElement('div');
                floatingElement.classList.add('floating-element');
                
                if (element.emoji) {
                    floatingElement.textContent = element.emoji;
                    floatingElement.style.fontSize = element.size;
                } else if (element.type === 'heart') {
                    floatingElement.innerHTML = '<i class="fas fa-heart"></i>';
                    floatingElement.style.color = element.color;
                    floatingElement.style.fontSize = element.size;
                } else if (element.type === 'star') {
                    floatingElement.innerHTML = '<i class="fas fa-star"></i>';
                    floatingElement.style.color = element.color;
                    floatingElement.style.fontSize = element.size;
                }
                
                // Random positioning
                const randomX = Math.random() * window.innerWidth;
                const randomY = Math.random() * window.innerHeight;
                floatingElement.style.left = \`\${randomX}px\`;
                floatingElement.style.top = \`\${randomY}px\`;
                
                // Animation duration and delay
                const duration = 5 + Math.random() * 10;
                const delay = Math.random() * 5;
                floatingElement.style.animationDuration = \`\${duration}s\`;
                floatingElement.style.animationDelay = \`\${delay}s\`;
                
                document.body.appendChild(floatingElement);
            }

            function createCursorEffect(e) {
                const cursorEffect = document.createElement('div');
                cursorEffect.classList.add('cursor-effect');
                cursorEffect.style.left = \`\${e.pageX}px\`;
                cursorEffect.style.top = \`\${e.pageY}px\`;
                document.body.appendChild(cursorEffect);
                
                setTimeout(() => {
                    cursorEffect.style.opacity = 1;
                    cursorEffect.style.transform = \`translate(-50%, -50%) scale(\${Math.random() * 0.5 + 0.5})\`;
                    
                    setTimeout(() => {
                        cursorEffect.style.opacity = 0;
                        setTimeout(() => {
                            cursorEffect.remove();
                        }, 500);
                    }, 300);
                }, 10);
            }
        });
    </script>
</body>
</html>`,
  "site2_cake": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Magical Birthday Cake</title>
    <style>
      /* Global Styles */
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Arial Rounded MT Bold", "Helvetica Rounded", Arial,
          sans-serif;
      }

      body {
        background: linear-gradient(135deg, #ffcce6, #c4e0ff);
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
      }

      /* Floating Balloons */
      .balloon {
        position: absolute;
        width: 40px;
        height: 50px;
        border-radius: 50%;
        animation: float 15s infinite ease-in-out;
        z-index: 1;
      }

      @keyframes float {
        0% {
          transform: translateY(100vh) translateX(0);
          opacity: 1;
        }
        100% {
          transform: translateY(-100px) translateX(50px);
          opacity: 0;
        }
      }

      /* Confetti */
      .confetti {
        position: absolute;
        width: 10px;
        height: 10px;
        background-color: #ffcc00;
        opacity: 0;
        animation: confettiFall 5s infinite ease-out;
        z-index: 1;
      }

      @keyframes confettiFall {
        0% {
          transform: translateY(-10vh) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translateY(100vh) rotate(720deg);
          opacity: 0;
        }
      }

      /* Birthday Cake Container */
      .cake-container {
        position: relative;
        width: 300px;
        height: 300px;
        margin: 20px auto;
        z-index: 10;
      }

      /* Cake Base */
      .cake {
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 200px;
        height: 120px;
        background: linear-gradient(to right, #ff85a2, #ff99b6);
        border-radius: 10px 10px 0 0;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      }

      .cake:before {
        content: "";
        position: absolute;
        top: -40px;
        left: 0;
        width: 100%;
        height: 40px;
        background: linear-gradient(to right, #fc6c85, #ff85a2);
        border-radius: 10px 10px 0 0;
      }

      .cake:after {
        content: "";
        position: absolute;
        top: -70px;
        left: 10%;
        width: 80%;
        height: 30px;
        background: linear-gradient(to right, #ffb3c6, #ffcce6);
        border-radius: 10px 10px 0 0;
      }

      /* Frosting & Decorations */
      .frosting {
        position: absolute;
        top: -75px;
        left: 15%;
        width: 70%;
        height: 5px;
        background: #ffffff;
        border-radius: 5px;
        box-shadow: 0 0 5px #ffcce6;
      }

      .decoration {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ff3366;
        box-shadow: 0 0 5px #ff99b6;
      }

      /* Candles */
      .candle-container {
        position: absolute;
        top: -95px;
        left: 0;
        width: 100%;
        display: flex;
        justify-content: center;
        gap: 20px;
        z-index: 15;
      }

      .candle {
        position: relative;
        width: 8px;
        height: 30px;
        background: linear-gradient(to top, #ffff99, #ff9933);
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .flame {
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        width: 12px;
        height: 20px;
        background: radial-gradient(
          ellipse at center,
          #ffff00,
          #ff9900,
          #ff6600
        );
        border-radius: 50% 50% 20% 20%;
        box-shadow: 0 0 10px #ff9900, 0 0 20px #ffff00;
        opacity: 1;
        animation: flicker 0.5s infinite alternate;
        z-index: 20;
      }

      @keyframes flicker {
        0% {
          transform: translateX(-50%) scale(1);
          opacity: 1;
        }
        100% {
          transform: translateX(-50%) scale(1.1);
          opacity: 0.9;
        }
      }

      .candle.blown .flame {
        opacity: 0;
        animation: none;
        transition: opacity 0.3s ease-out;
      }

      .smoke {
        position: absolute;
        top: -25px;
        left: 50%;
        transform: translateX(-50%);
        width: 8px;
        height: 0;
        background: rgba(200, 200, 200, 0.5);
        border-radius: 10px;
        opacity: 0;
        transition: all 0.5s ease;
      }

      .candle.blown .smoke {
        height: 30px;
        opacity: 0.7;
        animation: smokeRise 2s forwards;
      }

      @keyframes smokeRise {
        0% {
          height: 0;
          opacity: 0;
        }
        20% {
          height: 10px;
          opacity: 0.7;
        }
        100% {
          height: 30px;
          opacity: 0;
          transform: translateX(-50%) translateY(-30px) scale(1.5);
        }
      }

      /* Sparkles */
      .sparkle {
        position: absolute;
        width: 4px;
        height: 4px;
        background-color: #ffffff;
        border-radius: 50%;
        box-shadow: 0 0 5px #ffff99;
        opacity: 0;
        z-index: 12;
      }

      @keyframes sparkle {
        0% {
          transform: scale(0) rotate(0deg);
          opacity: 0;
        }
        50% {
          opacity: 1;
        }
        100% {
          transform: scale(1.5) rotate(90deg);
          opacity: 0;
        }
      }

      /* Enhanced Wish Message */
      .wish-message {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: rgba(255, 255, 255, 0.95);
        padding: 25px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(255, 105, 180, 0.8),
          0 0 20px rgba(255, 255, 255, 0.8), 0 0 40px rgba(255, 51, 102, 0.4);
        text-align: center;
        z-index: 100;
        opacity: 0;
        width: 90%;
        max-width: 400px;
        transition: all 0.5s ease;
        border: 3px solid rgba(255, 255, 255, 0.7);
      }

      .wish-message.show {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
        animation: bounceIn 0.8s;
      }

      @keyframes bounceIn {
        0% {
          transform: translate(-50%, -50%) scale(0);
          opacity: 0;
        }
        60% {
          transform: translate(-50%, -50%) scale(1.1);
          opacity: 1;
        }
        100% {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
        }
      }

      .wish-message h2 {
        color: #ff3366;
        font-size: 28px;
        margin-bottom: 15px;
        text-shadow: 0 0 5px rgba(255, 255, 255, 0.7);
        background: linear-gradient(45deg, #ff3366, #ff66b3);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .wish-message p {
        color: #333;
        font-size: 20px;
        margin-bottom: 20px;
        line-height: 1.5;
        font-weight: 500;
      }

      /* Fireworks */
      .firework {
        position: absolute;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        opacity: 0;
        z-index: 5;
      }

      @keyframes firework {
        0% {
          transform: scale(0);
          opacity: 1;
          box-shadow: 0 0 0 0px rgba(255, 255, 255, 0.9),
            0 0 0 0px rgba(255, 0, 102, 0.9), 0 0 0 0px rgba(255, 255, 0, 0.9),
            0 0 0 0px rgba(51, 204, 255, 0.9);
        }
        100% {
          transform: scale(1);
          opacity: 0;
          box-shadow: 0 0 0 50px rgba(255, 255, 255, 0),
            0 0 0 100px rgba(255, 0, 102, 0), 0 0 0 150px rgba(255, 255, 0, 0),
            0 0 0 200px rgba(51, 204, 255, 0);
        }
      }

      /* Navigation Buttons */
      .nav-buttons {
        position: fixed;
        bottom: 30px;
        left: 0;
        width: 100%;
        display: flex;
        justify-content: space-between;
        padding: 0 50px;
        z-index: 50;
      }

      .btn {
        padding: 12px 24px;
        background: linear-gradient(to right, #ff85a2, #ff3366);
        color: white;
        border: none;
        border-radius: 30px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(255, 51, 102, 0.4);
        transition: all 0.3s ease;
        outline: none;
      }

      .btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(255, 51, 102, 0.6);
      }

      .btn:active {
        transform: translateY(-1px);
        box-shadow: 0 5px 10px rgba(255, 51, 102, 0.4);
      }

      /* Improved Responsive Design */
      @media (max-width: 768px) {
        .cake-container {
          width: 250px;
          height: 250px;
        }

        .cake {
          width: 160px;
          height: 90px;
        }

        .candle-container {
          gap: 15px;
        }

        .wish-message h2 {
          font-size: 24px;
        }

        .wish-message p {
          font-size: 18px;
        }

        .nav-buttons {
          padding: 0 20px;
          bottom: 20px;
        }

        .btn {
          padding: 10px 18px;
          font-size: 15px;
        }
      }

      @media (max-width: 480px) {
        .cake-container {
          width: 200px;
          height: 200px;
          margin: 10px auto;
        }

        .cake {
          width: 130px;
          height: 80px;
        }

        .candle-container {
          gap: 12px;
          top: -85px;
        }

        .candle {
          width: 6px;
          height: 25px;
        }

        .wish-message {
          width: 85%;
          padding: 20px;
        }

        .wish-message h2 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .wish-message p {
          font-size: 16px;
          margin-bottom: 15px;
        }

        .nav-buttons {
          padding: 0 15px;
          bottom: 15px;
        }

        .btn {
          padding: 8px 14px;
          font-size: 14px;
          white-space: nowrap;
        }
      }

      /* Extra small devices */
      @media (max-width: 360px) {
        .cake-container {
          width: 180px;
          height: 180px;
        }

        .cake {
          width: 110px;
          height: 70px;
        }

        .candle-container {
          gap: 10px;
        }

        .wish-message {
          width: 90%;
          padding: 15px;
        }

        .wish-message h2 {
          font-size: 20px;
        }

        .wish-message p {
          font-size: 14px;
        }

        .nav-buttons {
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .btn {
          width: 100%;
          text-align: center;
          font-size: 13px;
        }
      }
    </style>
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
    />
    <script
      bis_use="true"
      type="text/javascript"
      charset="utf-8"
      data-bis-config='["facebook.com/","twitter.com/","youtube-nocookie.com/embed/","//vk.com/","//www.vk.com/","linkedin.com/","//www.linkedin.com/","//instagram.com/","//www.instagram.com/","//www.google.com/recaptcha/api2/","//hangouts.google.com/webchat/","//www.google.com/calendar/","//www.google.com/maps/embed","spotify.com/","soundcloud.com/","//player.vimeo.com/","//disqus.com/","//tgwidget.com/","//js.driftt.com/","friends2follow.com","/widget","login","//video.bigmir.net/","blogger.com","//smartlock.google.com/","//keep.google.com/","/web.tolstoycomments.com/","moz-extension://","chrome-extension://","/auth/","//analytics.google.com/","adclarity.com","paddle.com/checkout","hcaptcha.com","recaptcha.net","2captcha.com","accounts.google.com","www.google.com/shopping/customerreviews","buy.tinypass.com","gstatic.com","secureir.ebaystatic.com","docs.google.com","contacts.google.com","github.com","mail.google.com","chat.google.com","audio.xpleer.com","keepa.com","static.xx.fbcdn.net","sas.selleramp.com","1plus1.video","console.googletagservices.com","//lnkd.demdex.net/","//radar.cedexis.com/","//li.protechts.net/","challenges.cloudflare.com/","ogs.google.com"]'
      src="chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/traffic.js"
    ></script>
    <style type="text/css">
      @font-face {
        font-family: "Atlassian Sans";
        font-style: normal;
        font-weight: 400 653;
        font-display: swap;
        src: url("chrome-extension://liecbddmkiiihnedobmlmillhodjkdmb/fonts/AtlassianSans-latin.woff2")
          format("woff2");
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
          U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
          U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
    </style>
  </head>
  <body
    __processed_7adb44bb-c731-4b39-a819-dea3d74cf4d5__="true"
    bis_register="W3sibWFzdGVyIjp0cnVlLCJleHRlbnNpb25JZCI6ImVwcGlvY2VtaG1ubGJoanBsY2drb2ZjaWllZ29tY29uIiwiYWRibG9ja2VyU3RhdHVzIjp7IkRJU1BMQVkiOiJkaXNhYmxlZCIsIkZBQ0VCT09LIjoiZGlzYWJsZWQiLCJUV0lUVEVSIjoiZGlzYWJsZWQiLCJSRURESVQiOiJkaXNhYmxlZCIsIlBJTlRFUkVTVCI6ImRpc2FibGVkIiwiSU5TVEFHUkFNIjoiZGlzYWJsZWQiLCJMSU5LRURJTiI6ImRpc2FibGVkIiwiQ09ORklHIjoiZGlzYWJsZWQifSwidmVyc2lvbiI6IjIuMC4yMiIsInNjb3JlIjoyMDAyMn1d"
    data-new-gr-c-s-check-loaded="14.1235.0"
    data-gr-ext-installed=""
  >
    <!-- Balloons and Confetti will be added by JavaScript -->

    <!-- Birthday Cake -->
    <div class="cake-container" bis_skin_checked="1">
      <div class="cake" bis_skin_checked="1">
        <!-- Candles will be added by JavaScript -->
        <div class="candle-container" id="candleContainer" bis_skin_checked="1">
          <div class="candle" bis_skin_checked="1">
            <div class="flame" bis_skin_checked="1"></div>
            <div class="smoke" bis_skin_checked="1"></div>
          </div>
          <div class="candle" bis_skin_checked="1">
            <div class="flame" bis_skin_checked="1"></div>
            <div class="smoke" bis_skin_checked="1"></div>
          </div>
          <div class="candle" bis_skin_checked="1">
            <div class="flame" bis_skin_checked="1"></div>
            <div class="smoke" bis_skin_checked="1"></div>
          </div>
          <div class="candle" bis_skin_checked="1">
            <div class="flame" bis_skin_checked="1"></div>
            <div class="smoke" bis_skin_checked="1"></div>
          </div>
          <div class="candle" bis_skin_checked="1">
            <div class="flame" bis_skin_checked="1"></div>
            <div class="smoke" bis_skin_checked="1"></div>
          </div>
        </div>

        <!-- Frosting & Decorations -->
        <div class="frosting" bis_skin_checked="1"></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(102, 204, 255);
            top: -27.7843px;
            left: 69.0464%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 51, 102);
            top: -20.9579px;
            left: 63.1827%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 153, 102);
            top: -53.6883px;
            left: 92.6303%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(102, 204, 255);
            top: -28.5103px;
            left: 15.8253%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(153, 255, 102);
            top: -25.5573px;
            left: 20.4294%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 51, 102);
            top: -55.9018px;
            left: 22.8673%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 153, 102);
            top: -67.4554px;
            left: 28.5935%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 51, 102);
            top: -29.2915px;
            left: 2.81027%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 153, 102);
            top: -44.952px;
            left: 98.2541%;
          "
        ></div>
        <div
          class="decoration"
          bis_skin_checked="1"
          style="
            background-color: rgb(255, 153, 102);
            top: -51.9292px;
            left: 39.7651%;
          "
        ></div>
      </div>
    </div>

    <!-- Enhanced Wish Message Popup -->
    <div class="wish-message" id="wishMessage" bis_skin_checked="1">
      <h2>✨ Happy Birthday! ✨</h2>
      <p>Make a wish, Pachi! May all your dreams come true! May you get everything you wish for and more.And May God Bless you with all the happiness in this world.  🎂✨</p>
      <button class="btn" onclick="closeWishMessage()">Thank you! ❤️</button>
    </div>

    <!-- Navigation Buttons -->
    <div class="nav-buttons" bis_skin_checked="1">
      <button class="btn" onclick="goBack()">◀ Back to Memory Lane</button>
      <button class="btn" onclick="goNext()">Next Surprise ▶</button>
    </div>

    <script>
      // Global variables
      let candlesBlown = 0;
      const totalCandles = 5;
      let allCandlesBlown = false;

      // Initialize the page when it loads
      document.addEventListener("DOMContentLoaded", function () {
        createCandles();
        createBalloons();
        createConfetti();
        createDecorations();

        // Add event listeners for candle interaction
        document.querySelectorAll(".candle").forEach((candle) => {
          candle.addEventListener("click", blowOutCandle);
          candle.addEventListener("touchstart", blowOutCandle); // Better for mobile
          candle.addEventListener("mouseover", function (e) {
            if (e.buttons === 0) {
              // Only trigger on hover when not clicking
              blowOutCandle.call(this);
            }
          });
        });

        // For better mobile experience with touch
        document.addEventListener("touchmove", function (e) {
          const touch = e.touches[0];
          const element = document.elementFromPoint(
            touch.clientX,
            touch.clientY
          );
          if (
            element &&
            element.classList.contains("candle") &&
            !element.classList.contains("blown")
          ) {
            blowOutCandle.call(element);
          }
        });

        // Optional: Listen for keyboard input
        document.addEventListener("keypress", function (e) {
          if (e.key === "b" || e.key === "B") {
            // Press 'b' to simulate blowing
            blowRandomCandle();
          }
        });
      });

      // Create candles for the cake
      function createCandles() {
        const candleContainer = document.getElementById("candleContainer");

        for (let i = 0; i < totalCandles; i++) {
          const candle = document.createElement("div");
          candle.className = "candle";

          const flame = document.createElement("div");
          flame.className = "flame";

          const smoke = document.createElement("div");
          smoke.className = "smoke";

          candle.appendChild(flame);
          candle.appendChild(smoke);
          candleContainer.appendChild(candle);
        }
      }

      // Create floating balloons
      function createBalloons() {
        const colors = ["#ff66b3", "#66ccff", "#ff9966", "#99ff66", "#cc99ff"];
        const numBalloons = 15;

        for (let i = 0; i < numBalloons; i++) {
          const balloon = document.createElement("div");
          balloon.className = "balloon";
          balloon.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
          balloon.style.left = \`\${Math.random() * 100}%\`;
          balloon.style.animationDuration = \`\${15 + Math.random() * 10}s\`;
          balloon.style.animationDelay = \`\${Math.random() * 5}s\`;
          document.body.appendChild(balloon);
        }
      }

      // Create confetti pieces
      function createConfetti() {
        const colors = ["#ffcc00", "#ff66b3", "#66ccff", "#ff9966", "#99ff66"];
        const numConfetti = 50;

        for (let i = 0; i < numConfetti; i++) {
          const confetti = document.createElement("div");
          confetti.className = "confetti";
          confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
          confetti.style.left = \`\${Math.random() * 100}%\`;
          confetti.style.width = \`\${5 + Math.random() * 5}px\`;
          confetti.style.height = \`\${5 + Math.random() * 10}px\`;
          confetti.style.animationDuration = \`\${3 + Math.random() * 4}s\`;
          confetti.style.animationDelay = \`\${Math.random() * 5}s\`;
          document.body.appendChild(confetti);
        }
      }

      // Create cake decorations
      function createDecorations() {
        const cake = document.querySelector(".cake");
        const colors = ["#ff3366", "#ffcc00", "#66ccff", "#ff9966", "#99ff66"];
        const numDecorations = 10;

        for (let i = 0; i < numDecorations; i++) {
          const decoration = document.createElement("div");
          decoration.className = "decoration";
          decoration.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
          decoration.style.top = \`\${-20 - Math.random() * 50}px\`;
          decoration.style.left = \`\${Math.random() * 100}%\`;
          cake.appendChild(decoration);
        }
      }

      // Blow out a candle when clicked or hovered
      function blowOutCandle() {
        if (!this.classList.contains("blown")) {
          this.classList.add("blown");
          candlesBlown++;

          // Create sparkle effect
          createSparkleEffect(this);

          // Check if all candles are blown
          if (candlesBlown === totalCandles && !allCandlesBlown) {
            allCandlesBlown = true;
            setTimeout(showWishMessage, 1000);
          }
        }
      }

      // Simulate blowing a random candle
      function blowRandomCandle() {
        const unblownCandles = Array.from(
          document.querySelectorAll(".candle:not(.blown)")
        );
        if (unblownCandles.length > 0) {
          const randomCandle =
            unblownCandles[Math.floor(Math.random() * unblownCandles.length)];
          blowOutCandle.call(randomCandle);
        }
      }

      // Create sparkle effect around the blown candle
      function createSparkleEffect(candle) {
        const numSparkles = 10;
        const candleRect = candle.getBoundingClientRect();

        for (let i = 0; i < numSparkles; i++) {
          const sparkle = document.createElement("div");
          sparkle.className = "sparkle";
          sparkle.style.left = \`\${
            candleRect.left + Math.random() * candleRect.width
          }px\`;
          sparkle.style.top = \`\${
            candleRect.top + Math.random() * (candleRect.height / 2)
          }px\`;
          sparkle.style.animation = \`sparkle \${
            0.5 + Math.random() * 0.5
          }s forwards\`;
          document.body.appendChild(sparkle);

          // Remove sparkle after animation
          setTimeout(() => {
            sparkle.remove();
          }, 1000);
        }
      }

      // Show the wish message when all candles are blown
      function showWishMessage() {
        document.getElementById("wishMessage").classList.add("show");
        createFireworks();
      }

      // Close the wish message
      function closeWishMessage() {
        document.getElementById("wishMessage").classList.remove("show");
      }

      // Create fireworks effect
      function createFireworks() {
        const numFireworks = 10;
        const colors = ["#ff3366", "#ffcc00", "#66ccff", "#ff9966", "#99ff66"];

        for (let i = 0; i < numFireworks; i++) {
          setTimeout(() => {
            const firework = document.createElement("div");
            firework.className = "firework";
            firework.style.left = \`\${10 + Math.random() * 80}%\`;
            firework.style.top = \`\${10 + Math.random() * 60}%\`;
            firework.style.backgroundColor =
              colors[Math.floor(Math.random() * colors.length)];
            firework.style.animation = \`firework \${
              1 + Math.random()
            }s forwards\`;
            document.body.appendChild(firework);

            // Remove firework after animation
            setTimeout(() => {
              firework.remove();
            }, 2000);
          }, i * 300);
        }
      }

      // Navigation functions
      function goBack() {
        // Replace with actual back URL

        window.parent.loadPage("site2_memorylane");
      }

      function goNext() {
        // Replace with actual next URL

        window.parent.loadPage("site2_letter");
      }
    </script>

    </body>
</html>`,
  "gift_index": `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Happy Birthday!</title>
    <style>:root {
    --bg-color: #0f0c29;
    --bg-gradient: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
    --primary-color: #ff007f;
    --secondary-color: #7928ca;
    --text-color: #ffffff;
    --glass-bg: rgba(255, 255, 255, 0.05);
    --glass-border: rgba(255, 255, 255, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: var(--bg-gradient);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
    color: var(--text-color);
    font-family: 'Outfit', sans-serif;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden; /* For confetti and particles */
    perspective: 1000px;
}

@keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.particles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
}

.particle {
    position: absolute;
    border-radius: 50%;
    background: white;
    opacity: 0.5;
    animation: floatUp 10s infinite linear;
}

@keyframes floatUp {
    0% { transform: translateY(100vh) scale(0); opacity: 0; }
    50% { opacity: 0.8; }
    100% { transform: translateY(-10vh) scale(1); opacity: 0; }
}

.container {
    position: relative;
    z-index: 10;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: 800px;
}

/* Typography & Hero Animation */
.hero-text {
    margin-bottom: 3rem;
}

h1 {
    font-size: clamp(3rem, 10vw, 6rem);
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1.1;
    position: relative;
    text-shadow: 0 0 20px rgba(255, 0, 127, 0.5);
    animation: float 4s ease-in-out infinite;
}

h1.delay {
    animation-delay: 2s;
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

/* Glitch Effect */
.glitch {
    position: relative;
    color: white;
}
.glitch::before, .glitch::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.8;
}
.glitch::before {
    left: 2px;
    text-shadow: -2px 0 var(--primary-color);
    clip: rect(24px, 550px, 90px, 0);
    animation: glitch-anim-2 3s infinite linear alternate-reverse;
}
.glitch::after {
    left: -2px;
    text-shadow: -2px 0 var(--secondary-color);
    clip: rect(85px, 550px, 140px, 0);
    animation: glitch-anim 2.5s infinite linear alternate-reverse;
}

@keyframes glitch-anim {
    0% { clip: rect(78px, 9999px, 83px, 0); }
    20% { clip: rect(61px, 9999px, 16px, 0); }
    40% { clip: rect(31px, 9999px, 66px, 0); }
    60% { clip: rect(83px, 9999px, 47px, 0); }
    80% { clip: rect(4px, 9999px, 8px, 0); }
    100% { clip: rect(15px, 9999px, 94px, 0); }
}
@keyframes glitch-anim-2 {
    0% { clip: rect(65px, 9999px, 100px, 0); }
    20% { clip: rect(3px, 9999px, 20px, 0); }
    40% { clip: rect(10px, 9999px, 40px, 0); }
    60% { clip: rect(80px, 9999px, 90px, 0); }
    80% { clip: rect(40px, 9999px, 50px, 0); }
    100% { clip: rect(20px, 9999px, 30px, 0); }
}

/* Gift Box */
.gift-container {
    cursor: pointer;
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    perspective: 800px;
}

.gift-container:hover {
    transform: scale(1.1);
}

.gift {
    position: relative;
    width: 150px;
    height: 150px;
    margin: 0 auto;
    transform-style: preserve-3d;
    animation: wiggle 3s infinite;
}

@keyframes wiggle {
    0%, 10%, 20%, 30%, 100% { transform: rotate(0deg); }
    5%, 15%, 25% { transform: rotate(5deg); }
    10%, 20% { transform: rotate(-5deg); }
}

.gift-box {
    position: absolute;
    bottom: 0;
    width: 150px;
    height: 110px;
    background: linear-gradient(145deg, var(--primary-color), #c20061);
    border-radius: 10px;
    box-shadow: 0 15px 35px rgba(255, 0, 127, 0.4);
    border: 2px solid rgba(255, 255, 255, 0.2);
}

.gift-lid {
    position: absolute;
    top: 20px;
    left: -10px;
    width: 170px;
    height: 40px;
    background: linear-gradient(145deg, var(--secondary-color), #4c118a);
    border-radius: 5px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    z-index: 2;
    transition: transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transform-origin: bottom left;
    border: 2px solid rgba(255, 255, 255, 0.2);
}

.ribbon-vertical {
    position: absolute;
    left: 65px;
    width: 20px;
    height: 100%;
    background: gold;
    z-index: 1;
    box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.ribbon-horizontal {
    position: absolute;
    top: 60px;
    width: 100%;
    height: 20px;
    background: gold;
    z-index: 1;
    box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.bow {
    position: absolute;
    top: 0;
    left: 55px;
    width: 40px;
    height: 40px;
    z-index: 3;
    transition: opacity 0.3s ease;
}

.bow::before, .bow::after {
    content: '';
    position: absolute;
    width: 30px;
    height: 30px;
    background: gold;
    border-radius: 50% 50% 0 50%;
    transform: rotate(45deg);
    box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
}

.bow::before { left: -15px; transform: rotate(-45deg); }
.bow::after { left: 25px; transform: rotate(45deg); border-radius: 50% 50% 50% 0; }

.click-instruction {
    margin-top: 2rem;
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    letter-spacing: 2px;
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
}

/* Open State */
.gift-container.opened .gift-lid {
    transform: rotate(-110deg) translateY(-20px) translateX(-20px);
}
.gift-container.opened .bow {
    opacity: 0;
}
.gift-container.opened .gift {
    animation: none;
}
.gift-container.opened .click-instruction {
    opacity: 0;
    pointer-events: none;
}

/* Message Container */
.message-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    width: 90%;
    max-width: 600px;
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    padding: 3rem;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
    opacity: 0;
    pointer-events: none;
    transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    z-index: 20;
}

.message-container.show {
    opacity: 1;
    pointer-events: auto;
    transform: translate(-50%, -50%) scale(1);
}

.cake-img {
    width: 200px;
    height: 200px;
    object-fit: cover;
    border-radius: 50%;
    margin: -100px auto 20px;
    border: 5px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 0 30px rgba(255, 0, 127, 0.6);
    display: block;
    animation: glow 3s infinite alternate;
}

@keyframes glow {
    from { box-shadow: 0 0 20px rgba(255, 0, 127, 0.4); }
    to { box-shadow: 0 0 40px rgba(255, 0, 127, 0.8), 0 0 60px rgba(121, 40, 202, 0.6); }
}

.message-container h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(to right, #ff007f, #7928ca);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.message-container p {
    font-size: 1.2rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.9);
}

@media (max-width: 600px) {
    .message-container { padding: 2rem; }
    .cake-img { width: 150px; height: 150px; margin: -75px auto 20px; }
    .message-container h2 { font-size: 1.8rem; }
}
</style>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700;900&display=swap" rel="stylesheet">
    <!-- Confetti JS -->
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"></script>
</head>
<body>
    <div class="particles" id="particles"></div>
    
    <main class="container">
        <div class="hero-text">
            <h1 class="glitch" data-text="HAPPY">HAPPY</h1>
            <h1 class="glitch delay" data-text="BIRTHDAY">BIRTHDAY</h1>
        </div>

        <div class="gift-container" id="giftBox">
            <div class="gift">
                <div class="gift-lid"></div>
                <div class="gift-box"></div>
                <div class="ribbon-vertical"></div>
                <div class="ribbon-horizontal"></div>
                <div class="bow"></div>
            </div>
            <p class="click-instruction">Click me to open your gift!</p>
        </div>

        <div class="message-container hidden" id="messageContainer">
            <img src="assets/cake.png" alt="Magical Birthday Cake" class="cake-img">
            <h2>Wishing you a day filled with magic!</h2>
            <p>May all your dreams come true.</p>
        </div>
    </main>

    <script>// Floating Particles Background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize properties
        const size = Math.random() * 8 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;

        particle.style.width = \`\${size}px\`;
        particle.style.height = \`\${size}px\`;
        particle.style.left = \`\${left}%\`;
        particle.style.animationDuration = \`\${duration}s\`;
        particle.style.animationDelay = \`\${delay}s\`;

        particlesContainer.appendChild(particle);
    }
}

// Gift Interaction and Confetti
function setupGiftInteraction() {
    const giftBox = document.getElementById('giftBox');
    const messageContainer = document.getElementById('messageContainer');
    const heroText = document.querySelector('.hero-text');
    let isOpened = false;

    giftBox.addEventListener('click', () => {
        if (isOpened) return;
        isOpened = true;

        // 1. Animate Gift Opening
        giftBox.classList.add('opened');

        // 2. Fire Confetti
        fireConfetti();

        // 3. Fade out hero text slightly and show message
        setTimeout(() => {
            heroText.style.transition = 'opacity 1s';
            heroText.style.opacity = '0.2';
            
            messageContainer.classList.remove('hidden');
            // Small delay to ensure display:block applies before opacity transition
            setTimeout(() => {
                messageContainer.classList.add('show');
            }, 50);
            
            // Move gift box down out of the way
            giftBox.style.transform = 'translateY(200px) scale(0.8)';
            giftBox.style.opacity = '0.5';
        }, 800); // Wait for lid to open
    });
}

// Awesome Confetti Explosion using canvas-confetti
function fireConfetti() {
    const count = 200;
    const defaults = {
        origin: { y: 0.7 },
        zIndex: 100,
        colors: ['#ff007f', '#7928ca', '#ffffff', '#ffd700']
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
    });
    fire(0.2, {
        spread: 60,
    });
    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
    
    // Continuous light snow effect for a few seconds
    let end = Date.now() + (3 * 1000);
    let colors = ['#ff007f', '#ffffff'];

    (function frame() {
        confetti({
            particleCount: 2,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 2,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setupGiftInteraction();
});
</script>
</body>
</html>
`
};

function loadPage(pageId) {
  const iframe = document.getElementById('app-frame');
  const landing = document.getElementById('landing-page');

  if (pages[pageId]) {
    landing.style.display = 'none';
    iframe.style.display = 'block';
    iframe.srcdoc = pages[pageId];
  } else {
    console.error('Page not found:', pageId);
  }
}

function goHome() {
  const iframe = document.getElementById('app-frame');
  const landing = document.getElementById('landing-page');
  iframe.style.display = 'none';
  iframe.srcdoc = '';
  landing.style.display = 'flex';
}
