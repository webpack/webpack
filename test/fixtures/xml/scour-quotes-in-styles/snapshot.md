## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" open[39,79|40,43] text[79,81] open[81,88|82,87] text[88,118] close[118,126|120,125] text[126,128] attr[134,136|138,139|137,138|139,140]" attr[141,146|148,177|147,148|177,178]" open[128,180|129,133|178,179]/ text[180,181] close[181,187|183,186] text[187,188] end=188
```

## parses: tree

```
Document[0,188]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,187] name="svg" name[40,43] content[79,181] startTag[39,79] endTag[181,187]
    attributes: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    childNodes[0]: Text[79,81] value="\n "
    childNodes[1]: Element[81,126] name="style" name[82,87] content[88,118] startTag[81,88] endTag[118,126]
      childNodes: Text[88,118] value="use[id=\"t\"] {font-size: small}"
    childNodes[2]: Text[126,128] value="\n "
    childNodes[3]: Element[128,180] name="text" selfClosing name[129,133] content[180,180] startTag[128,180]
      attributes[0]: Attribute[134,140] name="id" value="t" name[134,136] value[138,139]
      attributes[1]: Attribute[141,178] name="style" value="font-family:'Times New Roman'" name[141,146] value[148,177]
    childNodes[4]: Text[180,181] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg">
 <style>use[id="t"] {font-size: small}</style>
 <text id="t" style="font-family:'Times New Roman'"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <style>use[id="t"] {font-size: small}</style>
 <text id="t" style="font-family:'Times New Roman'"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <style>use[id=t]{font-size:small}</style>
 <text id="t" style="font-family:Times New Roman"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>use[id="t"] {font-size: small}</style><text id="t" style="font-family:'Times New Roman'"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <style>use[id="t"] {font-size: small}</style>
 <text id="t" style="font-family:'Times New Roman'"/>
</svg>

```
