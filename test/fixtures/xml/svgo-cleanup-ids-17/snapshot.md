## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] open[110,116|111,115] text[116,125] attr[133,135|137,138|136,137|138,139]" attr[140,144|146,149|145,146|149,150]" attr[151,153|155,157|154,155|157,158]" attr[159,161|163,165|162,163|165,166]" attr[167,168|170,172|169,170|172,173]" open[125,175|126,132|173,174]/ text[175,184] attr[190,192|194,198|193,194|198,199]" attr[200,204|206,210|205,206|210,211]" attr[212,213|215,218|214,215|218,219]" attr[220,221|223,225|222,223|225,226]" attr[227,232|234,237|233,234|237,238]" attr[239,245|247,250|246,247|250,251]" open[184,253|185,189|251,252]/ text[253,258] close[258,265|260,264] text[265,270] attr[275,285|287,289|286,287|289,290]" open[270,292|271,274|290,291]/ text[292,297] attr[302,312|314,319|313,314|319,320]" open[297,322|298,301|320,321]/ text[322,323] close[323,329|325,328] text[329,330] end=330
```

## parses: tree

```
Document[0,330]
  childNodes: Element[0,329] name="svg" name[1,4] content[105,323] startTag[0,105] endTag[323,329]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 230 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,265] name="defs" name[111,115] content[116,258] startTag[110,116] endTag[258,265]
      childNodes[0]: Text[116,125] value="\n        "
      childNodes[1]: Element[125,175] name="circle" selfClosing name[126,132] content[175,175] startTag[125,175]
        attributes[0]: Attribute[133,139] name="id" value="a" name[133,135] value[137,138]
        attributes[1]: Attribute[140,150] name="fill" value="red" name[140,144] value[146,149]
        attributes[2]: Attribute[151,158] name="cx" value="60" name[151,153] value[155,157]
        attributes[3]: Attribute[159,166] name="cy" value="60" name[159,161] value[163,165]
        attributes[4]: Attribute[167,173] name="r" value="50" name[167,168] value[170,172]
      childNodes[2]: Text[175,184] value="\n        "
      childNodes[3]: Element[184,253] name="rect" selfClosing name[185,189] content[253,253] startTag[184,253]
        attributes[0]: Attribute[190,199] name="id" value="rect" name[190,192] value[194,198]
        attributes[1]: Attribute[200,211] name="fill" value="blue" name[200,204] value[206,210]
        attributes[2]: Attribute[212,219] name="x" value="120" name[212,213] value[215,218]
        attributes[3]: Attribute[220,226] name="y" value="10" name[220,221] value[223,225]
        attributes[4]: Attribute[227,238] name="width" value="100" name[227,232] value[234,237]
        attributes[5]: Attribute[239,251] name="height" value="100" name[239,245] value[247,250]
      childNodes[4]: Text[253,258] value="\n    "
    childNodes[2]: Text[265,270] value="\n    "
    childNodes[3]: Element[270,292] name="use" selfClosing name[271,274] content[292,292] startTag[270,292]
      attributes: Attribute[275,290] name="xlink:href" value="#a" name[275,285] value[287,289]
    childNodes[4]: Text[292,297] value="\n    "
    childNodes[5]: Element[297,322] name="use" selfClosing name[298,301] content[322,322] startTag[297,322]
      attributes: Attribute[302,320] name="xlink:href" value="#rect" name[302,312] value[314,319]
    childNodes[6]: Text[322,323] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <defs>
        <circle id="a" fill="red" cx="60" cy="60" r="50"/>
        <rect id="rect" fill="blue" x="120" y="10" width="100" height="100"/>
    </defs>
    <use xlink:href="#a"/>
    <use xlink:href="#rect"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 230 120" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><circle fill="red" id="a" cx="60" cy="60" r="50"/><path fill="blue" id="rect" d="M120 10H220V110H120z"/></defs><use xlink:href="#a"/><use xlink:href="#rect"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
