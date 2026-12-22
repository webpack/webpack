## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,52|42,50|50,51]/ comment[52,63|56,60|52,56]<!-- text[63,64] close[64,70|66,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,70] name="svg" name[1,4] content[40,64] startTag[0,40] endTag[64,70]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="a"
    childNodes[1]: Element[41,52] name="metadata" selfClosing name[42,50] content[52,52] startTag[41,52]
    childNodes[2]: Comment[52,63] value="note"
    childNodes[3]: Text[63,64] value=">"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/><!--note-->></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/>></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a&gt;</svg>
```
