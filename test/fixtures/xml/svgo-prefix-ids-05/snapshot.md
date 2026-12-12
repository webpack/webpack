## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,76|71,75] text[76,85] attr[101,103|105,115|104,105|115,116]" open[85,117|86,100] text[117,130] attr[136,142|144,146|143,144|146,147]" attr[148,158|160,165|159,160|165,166]" open[130,168|131,135|166,167]/ text[168,181] attr[187,193|195,198|194,195|198,199]" attr[200,210|212,216|211,212|216,217]" open[181,219|182,186|217,218]/ text[219,228] close[228,245|230,244] text[245,254] attr[270,272|274,284|273,274|284,285]" open[254,286|255,269] text[286,299] attr[305,311|313,315|312,313|315,316]" attr[317,327|329,332|328,329|332,333]" open[299,335|300,304|333,334]/ text[335,348] attr[354,360|362,365|361,362|365,366]" attr[367,377|379,384|378,379|384,385]" open[348,387|349,353|385,386]/ text[387,396] close[396,413|398,412] text[413,422] attr[438,440|442,452|441,442|452,453]" open[422,454|423,437] text[454,467] attr[473,479|481,483|480,481|483,484]" attr[485,495|497,501|496,497|501,502]" open[467,504|468,472|502,503]/ text[504,517] attr[523,529|531,534|530,531|534,535]" attr[536,546|548,554|547,548|554,555]" open[517,557|518,522|555,556]/ text[557,566] close[566,583|568,582] text[583,588] close[588,595|590,594] text[595,600] attr[606,610|612,628|611,612|628,629]" attr[630,631|633,635|632,633|635,636]" attr[637,638|640,642|639,640|642,643]" attr[644,649|651,654|650,651|654,655]" attr[656,662|664,667|663,664|667,668]" open[600,670|601,605|668,669]/ text[670,675] attr[681,685|687,703|686,687|703,704]" attr[705,706|708,711|707,708|711,712]" attr[713,714|716,718|715,716|718,719]" attr[720,725|727,730|726,727|730,731]" attr[732,738|740,743|739,740|743,744]" open[675,746|676,680|744,745]/ text[746,751] attr[757,761|763,779|762,763|779,780]" attr[781,782|784,787|783,784|787,788]" attr[789,790|792,794|791,792|794,795]" attr[796,801|803,806|802,803|806,807]" attr[808,814|816,819|815,816|819,820]" open[751,822|752,756|820,821]/ text[822,823] close[823,829|825,828] text[829,830] end=830
```

## parses: tree

```
Document[0,830]
  childNodes: Element[0,829] name="svg" name[1,4] content[65,823] startTag[0,65] endTag[823,829]
    attributes[0]: Attribute[5,16] name="width" value="340" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,595] name="defs" name[71,75] content[76,588] startTag[70,76] endTag[588,595]
      childNodes[0]: Text[76,85] value="\n        "
      childNodes[1]: Element[85,245] name="linearGradient" name[86,100] content[117,228] startTag[85,117] endTag[228,245]
        attributes: Attribute[101,116] name="id" value="gradient_1" name[101,103] value[105,115]
        childNodes[0]: Text[117,130] value="\n            "
        childNodes[1]: Element[130,168] name="stop" selfClosing name[131,135] content[168,168] startTag[130,168]
          attributes[0]: Attribute[136,147] name="offset" value="5%" name[136,142] value[144,146]
          attributes[1]: Attribute[148,166] name="stop-color" value="green" name[148,158] value[160,165]
        childNodes[2]: Text[168,181] value="\n            "
        childNodes[3]: Element[181,219] name="stop" selfClosing name[182,186] content[219,219] startTag[181,219]
          attributes[0]: Attribute[187,199] name="offset" value="95%" name[187,193] value[195,198]
          attributes[1]: Attribute[200,217] name="stop-color" value="gold" name[200,210] value[212,216]
        childNodes[4]: Text[219,228] value="\n        "
      childNodes[2]: Text[245,254] value="\n        "
      childNodes[3]: Element[254,413] name="linearGradient" name[255,269] content[286,396] startTag[254,286] endTag[396,413]
        attributes: Attribute[270,285] name="id" value="gradient_2" name[270,272] value[274,284]
        childNodes[0]: Text[286,299] value="\n            "
        childNodes[1]: Element[299,335] name="stop" selfClosing name[300,304] content[335,335] startTag[299,335]
          attributes[0]: Attribute[305,316] name="offset" value="5%" name[305,311] value[313,315]
          attributes[1]: Attribute[317,333] name="stop-color" value="red" name[317,327] value[329,332]
        childNodes[2]: Text[335,348] value="\n            "
        childNodes[3]: Element[348,387] name="stop" selfClosing name[349,353] content[387,387] startTag[348,387]
          attributes[0]: Attribute[354,366] name="offset" value="95%" name[354,360] value[362,365]
          attributes[1]: Attribute[367,385] name="stop-color" value="black" name[367,377] value[379,384]
        childNodes[4]: Text[387,396] value="\n        "
      childNodes[4]: Text[413,422] value="\n        "
      childNodes[5]: Element[422,583] name="linearGradient" name[423,437] content[454,566] startTag[422,454] endTag[566,583]
        attributes: Attribute[438,453] name="id" value="gradient_3" name[438,440] value[442,452]
        childNodes[0]: Text[454,467] value="\n            "
        childNodes[1]: Element[467,504] name="stop" selfClosing name[468,472] content[504,504] startTag[467,504]
          attributes[0]: Attribute[473,484] name="offset" value="5%" name[473,479] value[481,483]
          attributes[1]: Attribute[485,502] name="stop-color" value="blue" name[485,495] value[497,501]
        childNodes[2]: Text[504,517] value="\n            "
        childNodes[3]: Element[517,557] name="stop" selfClosing name[518,522] content[557,557] startTag[517,557]
          attributes[0]: Attribute[523,535] name="offset" value="95%" name[523,529] value[531,534]
          attributes[1]: Attribute[536,555] name="stop-color" value="orange" name[536,546] value[548,554]
        childNodes[4]: Text[557,566] value="\n        "
      childNodes[6]: Text[583,588] value="\n    "
    childNodes[2]: Text[595,600] value="\n    "
    childNodes[3]: Element[600,670] name="rect" selfClosing name[601,605] content[670,670] startTag[600,670]
      attributes[0]: Attribute[606,629] name="fill" value="url(#gradient_1)" name[606,610] value[612,628]
      attributes[1]: Attribute[630,636] name="x" value="10" name[630,631] value[633,635]
      attributes[2]: Attribute[637,643] name="y" value="10" name[637,638] value[640,642]
      attributes[3]: Attribute[644,655] name="width" value="100" name[644,649] value[651,654]
      attributes[4]: Attribute[656,668] name="height" value="100" name[656,662] value[664,667]
    childNodes[4]: Text[670,675] value="\n    "
    childNodes[5]: Element[675,746] name="rect" selfClosing name[676,680] content[746,746] startTag[675,746]
      attributes[0]: Attribute[681,704] name="fill" value="url(#gradient_2)" name[681,685] value[687,703]
      attributes[1]: Attribute[705,712] name="x" value="120" name[705,706] value[708,711]
      attributes[2]: Attribute[713,719] name="y" value="10" name[713,714] value[716,718]
      attributes[3]: Attribute[720,731] name="width" value="100" name[720,725] value[727,730]
      attributes[4]: Attribute[732,744] name="height" value="100" name[732,738] value[740,743]
    childNodes[6]: Text[746,751] value="\n    "
    childNodes[7]: Element[751,822] name="rect" selfClosing name[752,756] content[822,822] startTag[751,822]
      attributes[0]: Attribute[757,780] name="fill" value="url(#gradient_3)" name[757,761] value[763,779]
      attributes[1]: Attribute[781,788] name="x" value="230" name[781,782] value[784,787]
      attributes[2]: Attribute[789,795] name="y" value="10" name[789,790] value[792,794]
      attributes[3]: Attribute[796,807] name="width" value="100" name[796,801] value[803,806]
      attributes[4]: Attribute[808,820] name="height" value="100" name[808,814] value[816,819]
    childNodes[8]: Text[822,823] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg width="340" height="120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="gradient_1">
            <stop offset="5%" stop-color="green"/>
            <stop offset="95%" stop-color="gold"/>
        </linearGradient>
        <linearGradient id="gradient_2">
            <stop offset="5%" stop-color="red"/>
            <stop offset="95%" stop-color="black"/>
        </linearGradient>
        <linearGradient id="gradient_3">
            <stop offset="5%" stop-color="blue"/>
            <stop offset="95%" stop-color="orange"/>
        </linearGradient>
    </defs>
    <rect fill="url(#gradient_1)" x="10" y="10" width="100" height="100"/>
    <rect fill="url(#gradient_2)" x="120" y="10" width="100" height="100"/>
    <rect fill="url(#gradient_3)" x="230" y="10" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg height="120" width="340" xmlns="http://www.w3.org/2000/svg"><linearGradient id="gradient_1"><stop offset="5%" stop-color="green"/><stop offset="95%" stop-color="gold"/></linearGradient><linearGradient id="gradient_2"><stop offset="5%" stop-color="red"/><stop offset="95%" stop-color="#000"/></linearGradient><linearGradient id="gradient_3"><stop offset="5%" stop-color="blue"/><stop offset="95%" stop-color="orange"/></linearGradient><path d="M10 10H110V110H10z" fill="url(#gradient_1)"/><path d="M120 10H220V110H120z" fill="url(#gradient_2)"/><path d="M230 10H330V110H230z" fill="url(#gradient_3)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg width="340" height="120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="gradient_1">
            <stop offset="5%" stop-color="green"/>
            <stop offset="95%" stop-color="gold"/>
        </linearGradient>
        <linearGradient id="gradient_2">
            <stop offset="5%" stop-color="red"/>
            <stop offset="95%" stop-color="black"/>
        </linearGradient>
        <linearGradient id="gradient_3">
            <stop offset="5%" stop-color="blue"/>
            <stop offset="95%" stop-color="orange"/>
        </linearGradient>
    </defs>
    <rect fill="url(#gradient_1)" x="10" y="10" width="100" height="100"/>
    <rect fill="url(#gradient_2)" x="120" y="10" width="100" height="100"/>
    <rect fill="url(#gradient_3)" x="230" y="10" width="100" height="100"/>
</svg>

```
