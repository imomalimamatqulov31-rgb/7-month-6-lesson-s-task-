import { Action, Command, Ctx, On, Start, Update } from "nestjs-telegraf";

import { Context, Markup } from "telegraf";
import { keyboard } from "telegraf/markup";

@Update()

export class BotUpdate {
    @Start()
  async   onStart(@Ctx() ctx: Context) {
        await ctx.reply("Assalomu alaykum, botimizga xush kelibsiz, Botimizdan foydalanish uchun  avval pastdagi contackt tugmasi orqali  ro'yhatdan o'ting✅", Markup.keyboard([
            Markup.button.contactRequest("Ro'yhatdan o'tish")
        ]).resize().oneTime())

    }

@On("contact")
async onContact(@Ctx() ctx: Context) {
  if ("contact" in ctx.message!) {

    await ctx.reply(
      "<strong>Muvaffaqiyatli ro'yxatdan o'tdingiz 😊</strong>",
      {
        parse_mode: "HTML",
        ...Markup.inlineKeyboard([
          [Markup.button.callback("🍔 Taomlar", "foods")],
          [Markup.button.callback("📞 Aloqa", "contact")],
          [Markup.button.callback("ℹ️ Ma'lumot", "info")]
        ])
      }
    );
  }
}



@Action("foods")
async onFoods(@Ctx() ctx: Context) {
  await ctx.reply(
    "🍔 Taomlar ro'yxati 🤤",
    Markup.inlineKeyboard([
    [Markup.button.callback("🍕 Pizza - 45 000 so'm", "pizza")],
  [Markup.button.callback("🍔 Burger - 30 000 so'm", "burger")],
  [Markup.button.callback("🍟 Fries - 15 000 so'm", "fries")],
  [Markup.button.callback("🍚 Palov - 35 000 so'm", "plov")],
  [Markup.button.callback("🥟 Manti - 25 000 so'm", "manti")],
  [Markup.button.callback("🥘 Lag'mon - 40 000 so'm", "lagmon")],
  [Markup.button.callback("🍢 Shashlik - 25 000 so'm", "shashlik")],
  
    ])
    
  );
}

@Action('pizza')
async pizza(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://tse2.mm.bing.net/th/id/OIP.i4QyUBiLAhjlL_7IMWnMEAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🍕 Pizza  45 000 so'm</strong>" });
}
@Action('burger')
async burger(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://tse2.mm.bing.net/th/id/OIP.O-xOyr9wDAk-UdnJw9UtzgHaDt?rs=1&pid=ImgDetMain&o=7&rm=3", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🍔 Burger  30 000 so'm</strong>" });
}
@Action('fries')
async fries(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://th.bing.com/th/id/R.1aa52fafcc2680a61aecb2fc6299c630?rik=mTetTzfrxcYkcg&pid=ImgRaw&r=0", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🍟 Fries  15 000 so'm</strong>" });
}
@Action('plov')
async plov(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://tse3.mm.bing.net/th/id/OIP.PtUJrQ-y696S0ZwMVo3MTQHaFi?rs=1&pid=ImgDetMain&o=7&rm=3", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🍚 Palov  35 000 so'm</strong>" });
}
@Action('manti')
async manti(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://c8.alamy.com/comp/2H3ATA4/plate-of-turkish-dumplings-manti-2H3ATA4.jpg", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🥟 Manti  25 000 so'm</strong>" });
}
@Action('lagmon')
async lagmon(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://makepedia.uz/wp-content/uploads/2018/10/qovurma-lagmon-750x500.jpg", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan 🍜 Lag'mon  40 000 so'm</strong>" });
}
@Action('shashlik')
async shashlik(@Ctx() ctx: Context) {
  await ctx.answerCbQuery();
  await ctx.replyWithPhoto("https://butteroverbae.com/wp-content/uploads/2023/07/chicken-shashlik-dry-recipe-card.jpg", { parse_mode: "HTML", caption: " <strong>Siz buyurtma bermoqchi bo'lgan  🍢 Shashlik  25 000 so'm</strong>" });
}


@Action("contact")
async onContactBtn(@Ctx() ctx: Context) {
  await ctx.reply("📞 Aloqa: +998 88 399 88 60");
}

@Action("info")
async onInfo(@Ctx() ctx: Context) {
  await ctx.reply("<strong>ℹ️ Fresh Restaurant botiga xush kelibsiz! Bu yerda siz turli xil taomlarni menyudan tanlab, oson va tez buyurtma berishingiz mumkin. Buyurtmangiz qisqa vaqt ichida yetkazib beriladi. Bizning maqsadimiz sizga eng yaxshi xizmatni taqdim etish va sizning ovqatlanish tajribangizni yanada yoqimli qilishdir. Agar sizda savollar yoki takliflar bo'lsa, biz bilan bog'laning. Yoqimli ishtaha! 🍽️</strong>", {parse_mode: "HTML"})
}




    // @On('message')
    // async onMessage(@Ctx() ctx: Context) {
    //     await ctx.reply("Siz menga xabar yubordingiz")
    // }

    // @On('text')
    // async onText(@Ctx() ctx: Context) {
    //         if("text" in ctx.message!){
    //     const text = ctx.message.text;
    //     if(text.toLocaleLowerCase() == "salom"){
    //     await ctx.replyWithHTML("<strong>Assalomu alyakum</strong>", {disable_notification: false, })}
    // }
    // }

//     @On ('photo')
//     async onPhoto(@Ctx() ctx: Context) {
//         if("photo" in ctx.message!){
//             const photo = ctx.message.photo;
//             await ctx.replyWithPhoto(photo.at(-1)!.file_id)
//     }
// }

// @On("contact")
// async onContact(@Ctx() ctx: Context) {
//     if("contact" in ctx.message!){
//         const contact = ctx.message.contact;
//      await ctx.reply("Muvaffaqiyatli ro'yhatdan o'tdingiz!")
//     }
// }

// @On("location")
// async onLocation(@Ctx() ctx: Context) {
//     if("location" in ctx.message!){
//      console.log(ctx.message.location, ctx.from);
//      await ctx.reply("Sizning joylashuvingiz muvvaffaqiyatli qabul qilindi!")
//     }
// }
// @Command("help")
// async onHelp(@Ctx() ctx: Context) {
//     ctx.reply("Bu yerda yordam berish uchun")
// }

// @Command("inline")

// async onInlineCommand(@Ctx() ctx: Context) {

//     const keyboard = [
//         [
//             {
//                 text: "1",
//                 callback_data: "button1"
//             },
//             {
//                 text: "2",
//                 callback_data: "button2"
//             },
//             {
//                 text: "3",
//                 callback_data: "button3"
//             }
//         ],
//         [
//             {
                
//                 text: "4",
//                 callback_data: "button4"
            
//             }
//         ]
//     ]
//     await ctx.reply("Kerakli tugmani tanlang", {
//         reply_markup: {
//             inline_keyboard: keyboard
//         }
//     })
// }
// @Action("button1")
// async onButton1(@Ctx() ctx: Context) {
//     await ctx.reply("Siz 1-tugmani bosdingiz")
// }

// @Action("button2")
// async onButton2(@Ctx() ctx: Context) {
//     await ctx.reply("Siz 2-tugmani bosdingiz")
// }

// @Action("button3")
// async onButton3(@Ctx() ctx: Context) {
//     await ctx.reply("Siz 3-tugmani bosdingiz")
// }

// @Action("button4")
// async onButton4(@Ctx() ctx: Context) {
//     await ctx.reply("Siz 4-tugmani bosdingiz")
// }
// @Command("main")
// async onKeyboard(@Ctx() ctx: Context) {
// await ctx.reply("Tugmalardan birini tanlang", {
//     reply_markup: {
//        keyboard: [
//         ["1"], ["2"], ["3"]
//        ],
//       resize_keyboard: true,
//         one_time_keyboard: true
//     }
// })
// }
}