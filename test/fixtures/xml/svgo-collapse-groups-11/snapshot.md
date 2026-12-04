## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[55,57|59,60|58,59|60,61]" open[45,62|46,54] text[62,70] attr[76,77|79,82|78,79|82,83]" open[70,85|71,75|83,84]/ text[85,90] close[90,101|92,100] text[101,106] attr[112,113|115,118|114,115|118,119]" open[106,121|107,111|119,120]/ text[121,126] attr[129,138|140,147|139,140|147,148]" open[126,149|127,128] text[149,158] attr[164,165|167,170|166,167|170,171]" attr[172,181|183,192|182,183|192,193]" open[158,195|159,163|193,194]/ text[195,200] close[200,204|202,203] text[204,209] attr[212,216|218,225|217,218|225,226]" open[209,227|210,211] text[227,236] attr[242,243|245,248|244,245|248,249]" attr[250,259|261,270|260,261|270,271]" open[236,273|237,241|271,272]/ text[273,278] close[278,282|280,281] text[282,283] close[283,289|285,288] text[289,290] end=290
```

## parses: tree

```
Document[0,290]
  childNodes: Element[0,289] name="svg" name[1,4] content[40,283] startTag[0,40] endTag[283,289]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,101] name="clipPath" name[46,54] content[62,90] startTag[45,62] endTag[90,101]
      attributes: Attribute[55,61] name="id" value="a" name[55,57] value[59,60]
      childNodes[0]: Text[62,70] value="\n       "
      childNodes[1]: Element[70,85] name="path" selfClosing name[71,75] content[85,85] startTag[70,85]
        attributes: Attribute[76,83] name="d" value="..." name[76,77] value[79,82]
      childNodes[2]: Text[85,90] value="\n    "
    childNodes[2]: Text[101,106] value="\n    "
    childNodes[3]: Element[106,121] name="path" selfClosing name[107,111] content[121,121] startTag[106,121]
      attributes: Attribute[112,119] name="d" value="..." name[112,113] value[115,118]
    childNodes[4]: Text[121,126] value="\n    "
    childNodes[5]: Element[126,204] name="g" name[127,128] content[149,200] startTag[126,149] endTag[200,204]
      attributes: Attribute[129,148] name="clip-path" value="url(#a)" name[129,138] value[140,147]
      childNodes[0]: Text[149,158] value="\n        "
      childNodes[1]: Element[158,195] name="path" selfClosing name[159,163] content[195,195] startTag[158,195]
        attributes[0]: Attribute[164,171] name="d" value="..." name[164,165] value[167,170]
        attributes[1]: Attribute[172,193] name="transform" value="scale(.2)" name[172,181] value[183,192]
      childNodes[2]: Text[195,200] value="\n    "
    childNodes[6]: Text[204,209] value="\n    "
    childNodes[7]: Element[209,282] name="g" name[210,211] content[227,278] startTag[209,227] endTag[278,282]
      attributes: Attribute[212,226] name="mask" value="url(#a)" name[212,216] value[218,225]
      childNodes[0]: Text[227,236] value="\n        "
      childNodes[1]: Element[236,273] name="path" selfClosing name[237,241] content[273,273] startTag[236,273]
        attributes[0]: Attribute[242,249] name="d" value="..." name[242,243] value[245,248]
        attributes[1]: Attribute[250,271] name="transform" value="scale(.2)" name[250,259] value[261,270]
      childNodes[2]: Text[273,278] value="\n    "
    childNodes[8]: Text[282,283] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <clipPath id="a">
       <path d="..."/>
    </clipPath>
    <path d="..."/>
    <g clip-path="url(#a)">
        <path d="..." transform="scale(.2)"/>
    </g>
    <g mask="url(#a)">
        <path d="..." transform="scale(.2)"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><clipPath id="a"><path d="..."/></clipPath><path d="..."/><g clip-path="url(#a)"><path d="..." transform="scale(.2)"/></g><g mask="url(#a)"><path d="..." transform="scale(.2)"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
