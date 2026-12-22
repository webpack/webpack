## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,53|43,51|51,52]/ comment[53,64|57,61|53,57]<!-- comment[64,78|73,75|64,73]<![CDATA[ close[78,84|80,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes: Element[0,84] name="svg" name[1,4] content[40,78] startTag[0,40] endTag[78,84]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="]]"
    childNodes[1]: Element[42,53] name="metadata" selfClosing name[43,51] content[53,53] startTag[42,53]
    childNodes[2]: Comment[53,64] value="note"
    childNodes[3]: Text[64,78] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">]]<metadata/><!--note--><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">]]<metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">]]&lt;&amp;</svg>
```
