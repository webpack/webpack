## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,101|91,92|101,102]" open[0,103|1,4] text[103,106] attr[109,119|121,143|120,121|143,144]" attr[145,155|157,160|156,157|160,161]" attr[162,173|175,194|174,175|194,195]" open[106,196|107,108] text[196,201] attr[207,208|210,211|209,210|211,212]" attr[213,214|216,218|215,216|218,219]" open[201,220|202,206] text[220,223] close[223,230|225,229] text[230,233] close[233,237|235,236] text[237,238] close[238,244|240,243] text[244,245] end=245
```

## parses: tree

```
Document[0,245]
  childNodes: Element[0,244] name="svg" name[1,4] content[103,238] startTag[0,103] endTag[238,244]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,102] name="viewBox" value="0 0 50 50" name[83,90] value[92,101]
    childNodes[0]: Text[103,106] value="\n  "
    childNodes[1]: Element[106,237] name="a" name[107,108] content[196,233] startTag[106,196] endTag[233,237]
      attributes[0]: Attribute[109,144] name="xlink:href" value="https://duckduckgo.com" name[109,119] value[121,143]
      attributes[1]: Attribute[145,161] name="xlink:show" value="new" name[145,155] value[157,160]
      attributes[2]: Attribute[162,195] name="xlink:title" value="DuckDuckGo Homepage" name[162,173] value[175,194]
      childNodes[0]: Text[196,201] value="\n    "
      childNodes[1]: Element[201,230] name="text" name[202,206] content[220,223] startTag[201,220] endTag[223,230]
        attributes[0]: Attribute[207,212] name="x" value="0" name[207,208] value[210,211]
        attributes[1]: Attribute[213,219] name="y" value="10" name[213,214] value[216,218]
        childNodes: Text[220,223] value="uwu"
      childNodes[2]: Text[230,233] value="\n  "
    childNodes[2]: Text[237,238] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 50 50">
  <a xlink:href="https://duckduckgo.com" xlink:show="new" xlink:title="DuckDuckGo Homepage">
    <text x="0" y="10">uwu</text>
  </a>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><a xlink:href="https://duckduckgo.com" xlink:show="new" xlink:title="DuckDuckGo Homepage"><text x="0" y="10">uwu</text></a></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
