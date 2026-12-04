## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,84] open[84,90|85,89] text[90,99] attr[108,110|112,113|111,112|113,114]" open[99,115|100,107] text[115,128] open[128,135|129,133|133,134]/ text[135,144] close[144,154|146,153] text[154,163] attr[172,178|180,187|179,180|187,188]" attr[189,191|193,194|192,193|194,195]" open[163,197|164,171|195,196]/ text[197,202] close[202,209|204,208] text[209,214] open[214,217|215,216] text[217,226] open[226,234|227,233] text[234,247] open[247,251|248,249|249,250]/ text[251,260] close[260,269|262,268] text[269,278] attr[284,285|287,290|286,287|290,291]" open[278,293|279,283|291,292]/ text[293,298] close[298,302|300,301] text[302,303] close[303,309|305,308] text[309,310] end=310
```

## parses: tree

```
Document[0,310]
  childNodes: Element[0,309] name="svg" name[1,4] content[79,303] startTag[0,79] endTag[303,309]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:x" value="http://www.w3.org/1999/xlink" name[40,47] value[49,77]
    childNodes[0]: Text[79,84] value="\n    "
    childNodes[1]: Element[84,209] name="defs" name[85,89] content[90,202] startTag[84,90] endTag[202,209]
      childNodes[0]: Text[90,99] value="\n        "
      childNodes[1]: Element[99,154] name="pattern" name[100,107] content[115,144] startTag[99,115] endTag[144,154]
        attributes: Attribute[108,114] name="id" value="a" name[108,110] value[112,113]
        childNodes[0]: Text[115,128] value="\n            "
        childNodes[1]: Element[128,135] name="rect" selfClosing name[129,133] content[135,135] startTag[128,135]
        childNodes[2]: Text[135,144] value="\n        "
      childNodes[2]: Text[154,163] value="\n        "
      childNodes[3]: Element[163,197] name="pattern" selfClosing name[164,171] content[197,197] startTag[163,197]
        attributes[0]: Attribute[172,188] name="x:href" value="url(#a)" name[172,178] value[180,187]
        attributes[1]: Attribute[189,195] name="id" value="b" name[189,191] value[193,194]
      childNodes[4]: Text[197,202] value="\n    "
    childNodes[2]: Text[209,214] value="\n    "
    childNodes[3]: Element[214,302] name="g" name[215,216] content[217,298] startTag[214,217] endTag[298,302]
      childNodes[0]: Text[217,226] value="\n        "
      childNodes[1]: Element[226,269] name="marker" name[227,233] content[234,260] startTag[226,234] endTag[260,269]
        childNodes[0]: Text[234,247] value="\n            "
        childNodes[1]: Element[247,251] name="a" selfClosing name[248,249] content[251,251] startTag[247,251]
        childNodes[2]: Text[251,260] value="\n        "
      childNodes[2]: Text[269,278] value="\n        "
      childNodes[3]: Element[278,293] name="path" selfClosing name[279,283] content[293,293] startTag[278,293]
        attributes: Attribute[284,291] name="d" value="..." name[284,285] value[287,290]
      childNodes[4]: Text[293,298] value="\n    "
    childNodes[4]: Text[302,303] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://www.w3.org/1999/xlink">
    <defs>
        <pattern id="a">
            <rect/>
        </pattern>
        <pattern x:href="url(#a)" id="b"/>
    </defs>
    <g>
        <marker>
            <a/>
        </marker>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://www.w3.org/1999/xlink"><pattern id="a"><rect/></pattern><pattern id="b" x:href="url(#a)"/><path d="..."/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
