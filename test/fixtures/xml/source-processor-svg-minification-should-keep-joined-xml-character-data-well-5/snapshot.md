## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,52|42,50|50,51]/ comment[52,66|61,63|52,61]<![CDATA[ close[66,72|68,71] end=72
```

## parses: tree

```
Document[0,72]
  childNodes: Element[0,72] name="svg" name[1,4] content[40,66] startTag[0,40] endTag[66,72]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="a"
    childNodes[1]: Element[41,52] name="metadata" selfClosing name[42,50] content[52,52] startTag[41,52]
    childNodes[2]: Text[52,66] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a&lt;&amp;</svg>
```
