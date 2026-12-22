## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,120] open[120,131|121,129|129,130]/ comment[131,145|140,142|131,140]<![CDATA[ close[145,151|147,150] end=151
```

## parses: tree

```
Document[0,151]
  childNodes: Element[0,151] name="svg" name[1,4] content[40,145] startTag[0,40] endTag[145,151]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,120] value="<<<<<<<<<<<<<<<<<<<<"
    childNodes[1]: Element[120,131] name="metadata" selfClosing name[121,129] content[131,131] startTag[120,131]
    childNodes[2]: Text[131,145] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<metadata/><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<]]><metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<<&]]></svg>
```
