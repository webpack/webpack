## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[76,78|80,84|79,80|84,85]" attr[86,88|90,92|89,90|92,93]" attr[94,96|98,100|97,98|100,101]" attr[102,104|106,110|105,106|110,111]" attr[112,114|116,118|115,116|118,119]" open[60,120|61,75] text[120,133] attr[139,149|151,158|150,151|158,159]" open[133,162|134,138|160,161]/ text[162,171] close[171,188|173,187] text[188,193] close[193,200|195,199] text[200,205] attr[211,212|214,216|213,214|216,217]" attr[218,219|221,223|220,221|223,224]" attr[225,231|233,236|232,233|236,237]" attr[238,243|245,248|244,245|248,249]" attr[250,254|256,266|255,256|266,267]" open[205,270|206,210|268,269]/ text[270,271] close[271,277|273,276] text[277,278] end=278
```

## parses: tree

```
Document[0,278]
  childNodes: Element[0,277] name="svg" name[1,4] content[40,271] startTag[0,40] endTag[271,277]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,200] name="defs" name[46,50] content[51,193] startTag[45,51] endTag[193,200]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,188] name="linearGradient" name[61,75] content[120,171] startTag[60,120] endTag[171,188]
        attributes[0]: Attribute[76,85] name="id" value="渐变_1" name[76,78] value[80,84]
        attributes[1]: Attribute[86,93] name="x1" value="0%" name[86,88] value[90,92]
        attributes[2]: Attribute[94,101] name="y1" value="0%" name[94,96] value[98,100]
        attributes[3]: Attribute[102,111] name="x2" value="100%" name[102,104] value[106,110]
        attributes[4]: Attribute[112,119] name="y2" value="0%" name[112,114] value[116,118]
        childNodes[0]: Text[120,133] value="\n            "
        childNodes[1]: Element[133,162] name="stop" selfClosing name[134,138] content[162,162] startTag[133,162]
          attributes: Attribute[139,159] name="stop-color" value="#5a2100" name[139,149] value[151,158]
        childNodes[2]: Text[162,171] value="\n        "
      childNodes[2]: Text[188,193] value="\n    "
    childNodes[2]: Text[200,205] value="\n    "
    childNodes[3]: Element[205,270] name="rect" selfClosing name[206,210] content[270,270] startTag[205,270]
      attributes[0]: Attribute[211,217] name="x" value="30" name[211,212] value[214,216]
      attributes[1]: Attribute[218,224] name="y" value="30" name[218,219] value[221,223]
      attributes[2]: Attribute[225,237] name="height" value="150" name[225,231] value[233,236]
      attributes[3]: Attribute[238,249] name="width" value="370" name[238,243] value[245,248]
      attributes[4]: Attribute[250,267] name="fill" value="url(#渐变_1)" name[250,254] value[256,266]
    childNodes[4]: Text[270,271] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="渐变_1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop stop-color="#5a2100"/>
        </linearGradient>
    </defs>
    <rect x="30" y="30" height="150" width="370" fill="url(#渐变_1)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M30 30H400V180H30" fill="#5a2100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
