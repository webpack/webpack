## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,52|42,50|50,51]/ comment[52,63|56,60|52,56]<!-- comment[63,77|72,74|63,72]<![CDATA[ close[77,83|79,82] end=83
```

## parses: tree

```
Document[0,83]
  childNodes: Element[0,83] name="svg" name[1,4] content[40,77] startTag[0,40] endTag[77,83]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="a"
    childNodes[1]: Element[41,52] name="metadata" selfClosing name[42,50] content[52,52] startTag[41,52]
    childNodes[2]: Comment[52,63] value="note"
    childNodes[3]: Text[63,77] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/><!--note--><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a&lt;&amp;</svg>
```
