## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,70|64,69] text[70,140] close[140,148|142,147] text[148,151] attr[154,159|161,162|160,161|162,163]" open[151,164|152,153] text[164,169] attr[177,182|184,185|183,184|185,186]" attr[187,189|191,196|190,191|196,197]" attr[198,200|202,207|201,202|207,208]" attr[209,210|212,216|211,212|216,217]" open[169,219|170,176|217,218]/ text[219,224] attr[230,235|237,238|236,237|238,239]" attr[240,241|243,271|242,243|271,272]" open[224,274|225,229|272,273]/ text[274,277] close[277,281|279,280] text[281,282] close[282,288|284,287] text[288,289] end=289
```

## parses: tree

```
Document[0,289]
  childNodes: Element[0,288] name="svg" name[1,4] content[60,282] startTag[0,60] endTag[282,288]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 45 35" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,148] name="style" name[64,69] content[70,140] startTag[63,70] endTag[140,148]
      childNodes: Text[70,140] value="\n    .a {}\n\n    .a .b {\n      fill: none;\n      stroke: #000;\n    }\n  "
    childNodes[2]: Text[148,151] value="\n  "
    childNodes[3]: Element[151,281] name="g" name[152,153] content[164,277] startTag[151,164] endTag[277,281]
      attributes: Attribute[154,163] name="class" value="a" name[154,159] value[161,162]
      childNodes[0]: Text[164,169] value="\n    "
      childNodes[1]: Element[169,219] name="circle" selfClosing name[170,176] content[219,219] startTag[169,219]
        attributes[0]: Attribute[177,186] name="class" value="b" name[177,182] value[184,185]
        attributes[1]: Attribute[187,197] name="cx" value="42.97" name[187,189] value[191,196]
        attributes[2]: Attribute[198,208] name="cy" value="24.92" name[198,200] value[202,207]
        attributes[3]: Attribute[209,217] name="r" value="1.14" name[209,210] value[212,216]
      childNodes[2]: Text[219,224] value="\n    "
      childNodes[3]: Element[224,274] name="path" selfClosing name[225,229] content[274,274] startTag[224,274]
        attributes[0]: Attribute[230,239] name="class" value="b" name[230,235] value[237,238]
        attributes[1]: Attribute[240,272] name="d" value="M26,31s11.91-1.31,15.86-5.64" name[240,241] value[243,271]
      childNodes[4]: Text[274,277] value="\n  "
    childNodes[4]: Text[281,282] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 35">
  <style>
    .a {}

    .a .b {
      fill: none;
      stroke: #000;
    }
  </style>
  <g class="a">
    <circle class="b" cx="42.97" cy="24.92" r="1.14"/>
    <path class="b" d="M26,31s11.91-1.31,15.86-5.64"/>
  </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 45 35" xmlns="http://www.w3.org/2000/svg"><style>.a .b{fill:none;stroke:#000}</style><g class="a"><circle class="b" cx="42.97" cy="24.92" r="1.14"/><path class="b" d="M26 31s11.91-1.31 15.86-5.64"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
