## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,94|89,93] text[94,103] attr[109,111|113,118|112,113|118,119]" attr[120,121|123,140|122,123|140,141]" attr[142,147|149,158|148,149|158,159]" open[103,161|104,108|159,160]/ text[161,166] close[166,173|168,172] text[173,178] attr[184,189|191,206|190,191|206,207]" open[178,208|179,183] text[208,217] attr[227,237|239,245|238,239|245,246]" open[217,247|218,226] text[247,279] close[279,290|281,289] text[290,295] close[295,302|297,301] text[302,307] attr[313,315|317,322|316,317|322,323]" attr[324,325|327,344|326,327|344,345]" attr[346,351|353,362|352,353|362,363]" open[307,365|308,312|363,364]/ text[365,366] close[366,372|368,371] text[372,373] end=373
```

## parses: tree

```
Document[0,373]
  childNodes: Element[0,372] name="svg" name[1,4] content[83,366] startTag[0,83] endTag[366,372]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,173] name="defs" name[89,93] content[94,166] startTag[88,94] endTag[166,173]
      childNodes[0]: Text[94,103] value="\n        "
      childNodes[1]: Element[103,161] name="path" selfClosing name[104,108] content[161,161] startTag[103,161]
        attributes[0]: Attribute[109,119] name="id" value="path2" name[109,111] value[113,118]
        attributes[1]: Attribute[120,141] name="d" value="M200 200 l50 -300" name[120,121] value[123,140]
        attributes[2]: Attribute[142,159] name="style" value="opacity:0" name[142,147] value[149,158]
      childNodes[2]: Text[161,166] value="\n    "
    childNodes[2]: Text[173,178] value="\n    "
    childNodes[3]: Element[178,302] name="text" name[179,183] content[208,295] startTag[178,208] endTag[295,302]
      attributes: Attribute[184,207] name="style" value="font-size:24px;" name[184,189] value[191,206]
      childNodes[0]: Text[208,217] value="\n        "
      childNodes[1]: Element[217,290] name="textPath" name[218,226] content[247,279] startTag[217,247] endTag[279,290]
        attributes: Attribute[227,246] name="xlink:href" value="#path2" name[227,237] value[239,245]
        childNodes: Text[247,279] value="\n        this is path 2\n        "
      childNodes[2]: Text[290,295] value="\n    "
    childNodes[4]: Text[302,307] value="\n    "
    childNodes[5]: Element[307,365] name="path" selfClosing name[308,312] content[365,365] startTag[307,365]
      attributes[0]: Attribute[313,323] name="id" value="path1" name[313,315] value[317,322]
      attributes[1]: Attribute[324,345] name="d" value="M200 200 l50 -300" name[324,325] value[327,344]
      attributes[2]: Attribute[346,363] name="style" value="opacity:0" name[346,351] value[353,362]
    childNodes[6]: Text[365,366] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <defs>
        <path id="path2" d="M200 200 l50 -300" style="opacity:0"/>
    </defs>
    <text style="font-size:24px;">
        <textPath xlink:href="#path2">
        this is path 2
        </textPath>
    </text>
    <path id="path1" d="M200 200 l50 -300" style="opacity:0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path d="M200 200l50-300" id="path2" style="opacity:0"/></defs><text font-size="24">
        <textPath xlink:href="#path2">
        this is path 2
        </textPath>
    </text><path d="M200 200l50-300" id="path1" style="opacity:0"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
        <path id="path2" d="M200 200 l50 -300" style="opacity:0"/>
    </defs>
    <text style="font-size:24px;">
        <textPath xlink:href="#path2">
        this is path 2
        </textPath>
    </text>
    <path id="path1" d="M200 200 l50 -300" style="opacity:0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
        <path id="path2" d="M200 200 l50 -300" style="opacity:0"/>
    </defs>
    <text style="font-size:24px;">
        <textPath xlink:href="#path2">
        this is path 2
        </textPath>
    </text>
    <path id="path1" d="M200 200 l50 -300" style="opacity:0"/>
</svg>

```
