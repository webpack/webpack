## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,120] open[120,131|121,129|129,130]/ comment[131,142|135,139|131,135]<!-- comment[142,156|151,153|142,151]<![CDATA[ close[156,162|158,161] end=162
```

## parses: tree

```
Document[0,162]
  childNodes: Element[0,162] name="svg" name[1,4] content[40,156] startTag[0,40] endTag[156,162]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,120] value="<<<<<<<<<<<<<<<<<<<<"
    childNodes[1]: Element[120,131] name="metadata" selfClosing name[121,129] content[131,131] startTag[120,131]
    childNodes[2]: Comment[131,142] value="note"
    childNodes[3]: Text[142,156] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<metadata/><!--note--><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<]]><metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<<&]]></svg>
```
