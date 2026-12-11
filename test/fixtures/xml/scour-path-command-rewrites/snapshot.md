## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" open[22,62|23,26] text[62,65] attr[71,72|74,97|73,74|97,98]" open[65,101|66,70|99,100]/ text[101,104] attr[110,111|113,140|112,113|140,141]" open[104,144|105,109|142,143]/ text[144,147] attr[153,154|156,187|155,156|187,188]" open[147,191|148,152|189,190]/ text[191,194] attr[200,201|203,242|202,203|242,243]" open[194,246|195,199|244,245]/ text[246,249] attr[255,256|258,298|257,258|298,299]" open[249,302|250,254|300,301]/ text[302,303] close[303,309|305,308] text[309,310] end=310
```

## parses: tree

```
Document[0,310]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,309] name="svg" name[23,26] content[62,303] startTag[22,62] endTag[303,309]
    attributes: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,101] name="path" selfClosing name[66,70] content[101,101] startTag[65,101]
      attributes: Attribute[71,98] name="d" value="m100 100 l200 100 m0 0z" name[71,72] value[74,97]
    childNodes[2]: Text[101,104] value="\n  "
    childNodes[3]: Element[104,144] name="path" selfClosing name[105,109] content[144,144] startTag[104,144]
      attributes: Attribute[110,141] name="d" value="m100 100 v200 m0 0 100 100z" name[110,111] value[113,140]
    childNodes[4]: Text[144,147] value="\n  "
    childNodes[5]: Element[147,191] name="path" selfClosing name[148,152] content[191,191] startTag[147,191]
      attributes: Attribute[153,188] name="d" value="m100 100 v200 m0 0m0 0 2-1-2 1z" name[153,154] value[156,187]
    childNodes[6]: Text[191,194] value="\n  "
    childNodes[7]: Element[194,246] name="path" selfClosing name[195,199] content[246,246] startTag[194,246]
      attributes: Attribute[200,243] name="d" value="m100 100 v200 m0 0 3-5-5 3m0 0 2-1-2 1z" name[200,201] value[203,242]
    childNodes[8]: Text[246,249] value="\n  "
    childNodes[9]: Element[249,302] name="path" selfClosing name[250,254] content[302,302] startTag[249,302]
      attributes: Attribute[255,299] name="d" value="m100 100 v200 m0 0 3-5-5 3zm0 0 2-1-2 1z" name[255,256] value[258,298]
    childNodes[10]: Text[302,303] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg">
  <path d="m100 100 l200 100 m0 0z"/>
  <path d="m100 100 v200 m0 0 100 100z"/>
  <path d="m100 100 v200 m0 0m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3zm0 0 2-1-2 1z"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m100 100 l200 100 m0 0z"/>
  <path d="m100 100 v200 m0 0 100 100z"/>
  <path d="m100 100 v200 m0 0m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3zm0 0 2-1-2 1z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M300 200"/><path d="M100 300"/><path d="M100 300"/><path d="M100 300l3-5-5 3m0 0"/><path d="M100 300l3-5-5 3m2 2"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m100 100 l200 100 m0 0z"/>
  <path d="m100 100 v200 m0 0 100 100z"/>
  <path d="m100 100 v200 m0 0m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3m0 0 2-1-2 1z"/>
  <path d="m100 100 v200 m0 0 3-5-5 3zm0 0 2-1-2 1z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m100 100 l200 100 m0 0z" />
  <path d="m100 100 v200 m0 0 100 100z" />
  <path d="m100 100 v200 m0 0m0 0 2-1-2 1z" />
  <path d="m100 100 v200 m0 0 3-5-5 3m0 0 2-1-2 1z" />
  <path d="m100 100 v200 m0 0 3-5-5 3zm0 0 2-1-2 1z" />
</svg>

```
