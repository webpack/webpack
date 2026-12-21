## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] comment[40,54|49,51|40,49]<![CDATA[ open[54,65|55,63|63,64]/ comment[65,76|69,73|65,69]<!-- comment[76,90|85,87|76,85]<![CDATA[ close[90,96|92,95] end=96
```

## parses: tree

```
Document[0,96]
  childNodes: Element[0,96] name="svg" name[1,4] content[40,90] startTag[0,40] endTag[90,96]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,54] value="<&"
    childNodes[1]: Element[54,65] name="metadata" selfClosing name[55,63] content[65,65] startTag[54,65]
    childNodes[2]: Comment[65,76] value="note"
    childNodes[3]: Text[76,90] value="<&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<&]]><metadata/><!--note--><![CDATA[<&]]></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&amp;<metadata/>&lt;&amp;</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<&<&]]></svg>
```
