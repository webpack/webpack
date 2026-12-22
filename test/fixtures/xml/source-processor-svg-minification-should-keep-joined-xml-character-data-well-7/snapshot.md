## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,120] open[120,131|121,129|129,130]/ text[131,231] close[231,237|233,236] end=237
```

## parses: tree

```
Document[0,237]
  childNodes: Element[0,237] name="svg" name[1,4] content[40,231] startTag[0,40] endTag[231,237]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,120] value="<<<<<<<<<<<<<<<<<<<<"
    childNodes[1]: Element[120,131] name="metadata" selfClosing name[121,129] content[131,131] startTag[120,131]
    childNodes[2]: Text[131,231] value="&&&&&&&&&&&&&&&&&&&&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<metadata/>&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<]]><metadata/><![CDATA[&&&&&&&&&&&&&&&&&&&&]]></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<&&&&&&&&&&&&&&&&&&&&]]></svg>
```
