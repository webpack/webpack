## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,52|42,50|50,51]/ text[52,152] close[152,158|154,157] end=158
```

## parses: tree

```
Document[0,158]
  childNodes: Element[0,158] name="svg" name[1,4] content[40,152] startTag[0,40] endTag[152,158]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="a"
    childNodes[1]: Element[41,52] name="metadata" selfClosing name[42,50] content[52,52] startTag[41,52]
    childNodes[2]: Text[52,152] value="&&&&&&&&&&&&&&&&&&&&"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/>&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">a<metadata/><![CDATA[&&&&&&&&&&&&&&&&&&&&]]></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[a&&&&&&&&&&&&&&&&&&&&]]></svg>
```
