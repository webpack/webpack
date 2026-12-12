## tokenizes: tokens

```
open[0,5|1,4] text[5,8] open[8,14|9,13] text[14,19] attr[27,29|31,43|30,31|43,44]" attr[45,56|58,72|57,58|72,73]" attr[74,88|90,104|89,90|104,105]" attr[106,107|109,112|108,109|112,113]" attr[114,115|117,119|116,117|119,120]" attr[121,126|128,131|127,128|131,132]" attr[133,139|141,144|140,141|144,145]" open[19,146|20,26] text[146,153] attr[162,163|165,168|164,165|168,169]" attr[170,171|173,175|172,173|175,176]" attr[177,182|184,186|183,184|186,187]" attr[188,194|196,198|195,196|198,199]" attr[200,211|213,217|212,213|217,218]" open[153,220|154,161|218,219]/ text[220,227] attr[237,238|240,243|239,240|243,244]" attr[245,246|248,250|247,248|250,251]" attr[252,257|259,261|258,259|261,262]" attr[263,269|271,273|270,271|273,274]" attr[275,277|279,280|278,279|280,281]" attr[282,284|286,287|285,286|287,288]" attr[289,295|297,303|296,297|303,304]" open[227,306|228,236|304,305]/ text[306,313] open[313,322|314,320|320,321]/ text[322,327] close[327,336|329,335] text[336,339] close[339,346|341,345] text[346,349] attr[352,358|360,378|359,360|378,379]" open[349,381|350,351|379,380]/ text[381,382] close[382,388|384,387] text[388,389] end=389
```

## parses: tree

```
Document[0,389]
  childNodes: Element[0,388] name="svg" name[1,4] content[5,382] startTag[0,5] endTag[382,388]
    childNodes[0]: Text[5,8] value="\n  "
    childNodes[1]: Element[8,346] name="defs" name[9,13] content[14,339] startTag[8,14] endTag[339,346]
      childNodes[0]: Text[14,19] value="\n    "
      childNodes[1]: Element[19,336] name="filter" name[20,26] content[146,327] startTag[19,146] endTag[327,336]
        attributes[0]: Attribute[27,44] name="id" value="feTileFilter" name[27,29] value[31,43]
        attributes[1]: Attribute[45,73] name="filterUnits" value="userSpaceOnUse" name[45,56] value[58,72]
        attributes[2]: Attribute[74,105] name="primitiveUnits" value="userSpaceOnUse" name[74,88] value[90,104]
        attributes[3]: Attribute[106,113] name="x" value="115" name[106,107] value[109,112]
        attributes[4]: Attribute[114,120] name="y" value="40" name[114,115] value[117,119]
        attributes[5]: Attribute[121,132] name="width" value="250" name[121,126] value[128,131]
        attributes[6]: Attribute[133,145] name="height" value="250" name[133,139] value[141,144]
        childNodes[0]: Text[146,153] value="\n      "
        childNodes[1]: Element[153,220] name="feFlood" selfClosing name[154,161] content[220,220] startTag[153,220]
          attributes[0]: Attribute[162,169] name="x" value="115" name[162,163] value[165,168]
          attributes[1]: Attribute[170,176] name="y" value="40" name[170,171] value[173,175]
          attributes[2]: Attribute[177,187] name="width" value="54" name[177,182] value[184,186]
          attributes[3]: Attribute[188,199] name="height" value="19" name[188,194] value[196,198]
          attributes[4]: Attribute[200,218] name="flood-color" value="lime" name[200,211] value[213,217]
        childNodes[2]: Text[220,227] value="\n      "
        childNodes[3]: Element[227,306] name="feOffset" selfClosing name[228,236] content[306,306] startTag[227,306]
          attributes[0]: Attribute[237,244] name="x" value="115" name[237,238] value[240,243]
          attributes[1]: Attribute[245,251] name="y" value="40" name[245,246] value[248,250]
          attributes[2]: Attribute[252,262] name="width" value="50" name[252,257] value[259,261]
          attributes[3]: Attribute[263,274] name="height" value="25" name[263,269] value[271,273]
          attributes[4]: Attribute[275,281] name="dx" value="6" name[275,277] value[279,280]
          attributes[5]: Attribute[282,288] name="dy" value="6" name[282,284] value[286,287]
          attributes[6]: Attribute[289,304] name="result" value="offset" name[289,295] value[297,303]
        childNodes[4]: Text[306,313] value="\n      "
        childNodes[5]: Element[313,322] name="feTile" selfClosing name[314,320] content[322,322] startTag[313,322]
        childNodes[6]: Text[322,327] value="\n    "
      childNodes[2]: Text[336,339] value="\n  "
    childNodes[2]: Text[346,349] value="\n  "
    childNodes[3]: Element[349,381] name="g" selfClosing name[350,351] content[381,381] startTag[349,381]
      attributes: Attribute[352,379] name="filter" value="url(#feTileFilter)" name[352,358] value[360,378]
    childNodes[4]: Text[381,382] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg>
  <defs>
    <filter
  id="feTileFilter" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"
  x="115" y="40" width="250" height="250"
>
      <feFlood x="115" y="40" width="54" height="19" flood-color="lime"/>
      <feOffset x="115" y="40" width="50" height="25" dx="6" dy="6" result="offset"/>
      <feTile/>
    </filter>
  </defs>
  <g filter="url(#feTileFilter)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<svg>
  <defs>
    <filter height="250" width="250" x="115" y="40" filterUnits="userSpaceOnUse" id="feTileFilter" primitiveUnits="userSpaceOnUse">
      <feFlood height="19" width="54" x="115" y="40" flood-color="lime"/>
      <feOffset height="25" width="50" x="115" y="40" dx="6" dy="6" result="offset"/>
      <feTile/>
    </filter>
  </defs>
  <g filter="url(#feTileFilter)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg>
  <defs>
    <filter id="feTileFilter" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="115" y="40" width="250" height="250">
      <feFlood x="115" y="40" width="54" height="19" flood-color="lime"/>
      <feOffset x="115" y="40" width="50" height="25" dx="6" dy="6" result="offset"/>
      <feTile/>
    </filter>
  </defs>
  <g filter="url(#feTileFilter)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg>
  <defs>
    <filter id="feTileFilter" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="115" y="40" width="250" height="250">
      <feFlood x="115" y="40" width="54" height="19" flood-color="lime"/>
      <feOffset x="115" y="40" width="50" height="25" dx="6" dy="6" result="offset"/>
      <feTile/>
    </filter>
  </defs>
  <g filter="url(#feTileFilter)"/>
</svg>

```
