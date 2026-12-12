## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,67|69,80|68,69|80,81]" attr[82,87|89,115|88,89|115,116]" attr[117,124|126,129|125,126|129,130]" open[55,131|56,59] text[131,134] attr[140,141|143,179|142,143|179,180]" attr[181,185|187,191|186,187|191,192]" open[134,195|135,139|193,194]/ text[195,196] close[196,202|198,201] text[202,203] end=203
```

## parses: tree

```
Document[0,203]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,202] name="svg" name[56,59] content[131,196] startTag[55,131] endTag[196,202]
    attributes[0]: Attribute[60,81] name="viewBox" value="0 0 400 400" name[60,67] value[69,80]
    attributes[1]: Attribute[82,116] name="xmlns" value="http://www.w3.org/2000/svg" name[82,87] value[89,115]
    attributes[2]: Attribute[117,130] name="version" value="1.1" name[117,124] value[126,129]
    childNodes[0]: Text[131,134] value="\n  "
    childNodes[1]: Element[134,195] name="path" selfClosing name[135,139] content[195,195] startTag[134,195]
      attributes[0]: Attribute[140,180] name="d" value="M 100,100 l200,0 l0,100 h-200 l0,0 z" name[140,141] value[143,179]
      attributes[1]: Attribute[181,192] name="fill" value="blue" name[181,185] value[187,191]
    childNodes[2]: Text[195,196] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M 100,100 l200,0 l0,100 h-200 l0,0 z" fill="blue"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M 100,100 l200,0 l0,100 h-200 l0,0 z" fill="blue"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><path d="M100 100H300V200H100" fill="blue"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M 100,100 l200,0 l0,100 h-200 l0,0 z" fill="blue"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
  <path d="M 100,100 l200,0 l0,100 h-200 l0,0 z" fill="blue" />
</svg>

```
