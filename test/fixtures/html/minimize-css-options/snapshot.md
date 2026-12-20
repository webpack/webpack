## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,40] open[40,47|41,46] text[47,675] close[675,683|677,682] text[683,684] close[684,691|686,690] text[691,692] open[692,698|693,697] text[698,699] attr[702,707|709,720|708,709|720,721]" open[699,722|700,701] text[722,765] close[765,769|767,768] text[769,770] attr[773,778|780,791|779,780|791,792]" open[770,793|771,772] text[793,823] close[823,827|825,826] text[827,828] attr[831,836|838,850|837,838|850,851]" open[828,852|829,830] text[852,898] close[898,902|900,901] text[902,903] attr[906,911|913,939|912,913|939,940]" open[903,941|904,905] text[941,981] close[981,985|983,984] text[985,986] attr[989,994|996,1036|995,996|1036,1037]" open[986,1038|987,988] text[1038,1089] close[1089,1093|1091,1092] text[1093,1094] close[1094,1101|1096,1100] text[1101,1102] close[1102,1109|1104,1108] text[1109,1110] end=1110
```

## parses: tree

```
Document[0,1110]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1110] name="html" name[17,21] content[32,1110] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,684] name="head" name[34,38] content[39,684] startTag[33,39]
      childNodes[0]: Text[39,40] value="\n"
      childNodes[1]: Element[40,683] name="style" name[41,46] content[47,675] startTag[40,47] endTag[675,683]
        childNodes: Text[47,675] value="\n\t/* the same rewrite a `.css` asset gets: sixteen pixels are one pica */\n\t.t01 { width: 16px }\n\t/* ten millimeters are one centimeter */\n\t.t02 { width: 10mm }\n\t/* a length no other unit spells shorter keeps its own */\n\t.t03 { width: 17px }\n\t/* a custom property is rewritten here as it is in a `.css` asset */\n\t.t04 { --a: #ffffff }\n\t/* a color the hex only approximates converts here as it does there */\n\t.t05 { background: hwb(194 0% 0%) }\n\t/* a declaration a later one overrides goes here as it does in a `.css`\n\t   asset, this target naming no browser to answer for it */\n\t.t06 { color: #c65d06; color: lab(50% 100 -100) }\n"
      childNodes[2]: Text[683,684] value="\n"
    childNodes[1]: Text[691,692] value="\n"
    childNodes[2]: Element[692,1110] name="body" name[693,697] content[698,1110] startTag[692,698]
      childNodes[0]: Text[698,699] value="\n"
      childNodes[1]: Element[699,769] name="p" name[700,701] content[722,765] startTag[699,722] endTag[765,769]
        attributes: Attribute[702,721] name="style" value="width: 16px" name[702,707] value[709,720]
        childNodes: Text[722,765] value="a style attribute is handed the same option"
      childNodes[2]: Text[769,770] value="\n"
      childNodes[3]: Element[770,827] name="p" name[771,772] content[793,823] startTag[770,793] endTag[823,827]
        attributes: Attribute[773,792] name="style" value="width: 17px" name[773,778] value[780,791]
        childNodes: Text[793,823] value="...and declines the same cases"
      childNodes[4]: Text[827,828] value="\n"
      childNodes[5]: Element[828,902] name="p" name[829,830] content[852,898] startTag[828,852] endTag[898,902]
        attributes: Attribute[831,851] name="style" value="--a: #ffffff" name[831,836] value[838,850]
        childNodes: Text[852,898] value="...and rewrites a custom property the same way"
      childNodes[6]: Text[902,903] value="\n"
      childNodes[7]: Element[903,985] name="p" name[904,905] content[941,981] startTag[903,941] endTag[981,985]
        attributes: Attribute[906,940] name="style" value="background: hwb(194 0% 0%)" name[906,911] value[913,939]
        childNodes: Text[941,981] value="...and approximates a color the same way"
      childNodes[8]: Text[985,986] value="\n"
      childNodes[9]: Element[986,1093] name="p" name[987,988] content[1038,1089] startTag[986,1038] endTag[1089,1093]
        attributes: Attribute[989,1037] name="style" value="color: #c65d06; color: lab(50% 100 -100)" name[989,994] value[996,1036]
        childNodes: Text[1038,1089] value="...and drops an overridden declaration the same way"
      childNodes[10]: Text[1093,1110] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
<style>
	/* the same rewrite a `.css` asset gets: sixteen pixels are one pica */
	.t01 { width: 16px }
	/* ten millimeters are one centimeter */
	.t02 { width: 10mm }
	/* a length no other unit spells shorter keeps its own */
	.t03 { width: 17px }
	/* a custom property is rewritten here as it is in a `.css` asset */
	.t04 { --a: #ffffff }
	/* a color the hex only approximates converts here as it does there */
	.t05 { background: hwb(194 0% 0%) }
	/* a declaration a later one overrides goes here as it does in a `.css`
	   asset, this target naming no browser to answer for it */
	.t06 { color: #c65d06; color: lab(50% 100 -100) }
</style>
</head>
<body>
<p style="width: 16px">a style attribute is handed the same option</p>
<p style="width: 17px">...and declines the same cases</p>
<p style="--a: #ffffff">...and rewrites a custom property the same way</p>
<p style="background: hwb(194 0% 0%)"
      >...and approximates a color the same way</p
    >
<p style="color: #c65d06; color: lab(50% 100 -100)"
      >...and drops an overridden declaration the same way</p
    >
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><style>
	/* the same rewrite a `.css` asset gets: sixteen pixels are one pica */
	.t01 { width: 16px }
	/* ten millimeters are one centimeter */
	.t02 { width: 10mm }
	/* a length no other unit spells shorter keeps its own */
	.t03 { width: 17px }
	/* a custom property is rewritten here as it is in a `.css` asset */
	.t04 { --a: #ffffff }
	/* a color the hex only approximates converts here as it does there */
	.t05 { background: hwb(194 0% 0%) }
	/* a declaration a later one overrides goes here as it does in a `.css`
	   asset, this target naming no browser to answer for it */
	.t06 { color: #c65d06; color: lab(50% 100 -100) }
</style></head><body>
<p style="width: 16px">a style attribute is handed the same option</p>
<p style="width: 17px">...and declines the same cases</p>
<p style="--a: #ffffff">...and rewrites a custom property the same way</p>
<p style="background: hwb(194 0% 0%)">...and approximates a color the same way</p>
<p style="color: #c65d06; color: lab(50% 100 -100)">...and drops an overridden declaration the same way</p>


</body></html>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"convertLengthUnits":true,"convertApproximateColors":true,"rewriteCustomProperties":true}}}: code

```
<!doctype html><html lang=en><head><style>.t01{width:1pc}.t02{width:1cm}.t03{width:17px}.t04{--a:#fff}.t05{background:#00c3ff}.t06{color:#c900ff}</style></head><body>
<p style=width:1pc>a style attribute is handed the same option</p>
<p style=width:17px>...and declines the same cases</p>
<p style=--a:#fff>...and rewrites a custom property the same way</p>
<p style=background:#00c3ff>...and approximates a color the same way</p>
<p style=color:#c900ff>...and drops an overridden declaration the same way</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
<style>
	/* the same rewrite a `.css` asset gets: sixteen pixels are one pica */
	.t01 { width: 16px }
	/* ten millimeters are one centimeter */
	.t02 { width: 10mm }
	/* a length no other unit spells shorter keeps its own */
	.t03 { width: 17px }
	/* a custom property is rewritten here as it is in a `.css` asset */
	.t04 { --a: #ffffff }
	/* a color the hex only approximates converts here as it does there */
	.t05 { background: hwb(194 0% 0%) }
	/* a declaration a later one overrides goes here as it does in a `.css`
	   asset, this target naming no browser to answer for it */
	.t06 { color: #c65d06; color: lab(50% 100 -100) }
</style>
</head>
<body>
<p style="width: 16px">a style attribute is handed the same option</p>
<p style="width: 17px">...and declines the same cases</p>
<p style="--a: #ffffff">...and rewrites a custom property the same way</p>
<p style="background: hwb(194 0% 0%)">...and approximates a color the same way</p>
<p style="color: #c65d06; color: lab(50% 100 -100)">...and drops an overridden declaration the same way</p>
</body>
</html>

```
