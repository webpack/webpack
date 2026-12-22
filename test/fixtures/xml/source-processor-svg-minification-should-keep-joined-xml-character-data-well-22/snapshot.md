## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,120] open[120,131|121,129|129,130]/ comment[131,142|135,139|131,135]<!-- text[142,242] close[242,248|244,247] end=248
```

## parses: tree

```
Document[0,248]
  childNodes: Element[0,248] name="svg" name[1,4] content[40,242] startTag[0,40] endTag[242,248]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,120] value="<<<<<<<<<<<<<<<<<<<<"
    childNodes[1]: Element[120,131] name="metadata" selfClosing name[121,129] content[131,131] startTag[120,131]
    childNodes[2]: Comment[131,142] value="note"
    childNodes[3]: Text[142,242] value="&&&&&&&&&&&&&&&&&&&&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<metadata/><!--note-->&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<]]><metadata/><![CDATA[&&&&&&&&&&&&&&&&&&&&]]></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<&&&&&&&&&&&&&&&&&&&&]]></svg>
```
