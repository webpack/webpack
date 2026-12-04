## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,88] close[88,96|90,95] text[96,101] attr[107,112|114,117|113,114|117,118]" attr[119,125|127,130|126,127|130,131]" attr[132,137|139,142|138,139|142,143]" attr[144,149|151,231|150,151|231,232]" open[101,234|102,106|232,233]/ text[234,235] close[235,241|237,240] text[241,242] end=242
```

## parses: tree

```
Document[0,242]
  childNodes: Element[0,241] name="svg" name[1,4] content[72,235] startTag[0,72] endTag[235,241]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,96] name="style" name[78,83] content[84,88] startTag[77,84] endTag[88,96]
      childNodes: Text[84,88] value="\n\t  "
    childNodes[2]: Text[96,101] value="\n    "
    childNodes[3]: Element[101,234] name="rect" selfClosing name[102,106] content[234,234] startTag[101,234]
      attributes[0]: Attribute[107,118] name="width" value="100" name[107,112] value[114,117]
      attributes[1]: Attribute[119,131] name="height" value="100" name[119,125] value[127,130]
      attributes[2]: Attribute[132,143] name="class" value="st0" name[132,137] value[139,142]
      attributes[3]: Attribute[144,232] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[144,149] value[151,231]
    childNodes[4]: Text[234,235] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
	  </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>
	  </style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
