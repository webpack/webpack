## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,67|69,80|68,69|80,81]" attr[82,87|89,115|88,89|115,116]" attr[117,124|126,129|125,126|129,130]" open[55,131|56,59] text[131,134] attr[140,141|143,199|142,143|199,200]" attr[201,205|207,210|206,207|210,211]" open[134,214|135,139|212,213]/ text[214,215] close[215,221|217,220] text[221,222] end=222
```

## parses: tree

```
Document[0,222]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,221] name="svg" name[56,59] content[131,215] startTag[55,131] endTag[215,221]
    attributes[0]: Attribute[60,81] name="viewBox" value="0 0 400 400" name[60,67] value[69,80]
    attributes[1]: Attribute[82,116] name="xmlns" value="http://www.w3.org/2000/svg" name[82,87] value[89,115]
    attributes[2]: Attribute[117,130] name="version" value="1.1" name[117,124] value[126,129]
    childNodes[0]: Text[131,134] value="\n  "
    childNodes[1]: Element[134,214] name="path" selfClosing name[135,139] content[214,214] startTag[134,214]
      attributes[0]: Attribute[140,200] name="d" value="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" name[140,141] value[143,199]
      attributes[1]: Attribute[201,211] name="fill" value="red" name[201,205] value[207,210]
    childNodes[2]: Text[214,215] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2
  
  
  
l100.00000,2000.0E-01	z" fill="red"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"svgPrecision":2}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2          l100.00000,2000.0E-01 z" fill="red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M  300. 100 h-50-1.5E+2
  
  
  
l100.00000,2000.0E-01	z" fill="red" />
</svg>

```
