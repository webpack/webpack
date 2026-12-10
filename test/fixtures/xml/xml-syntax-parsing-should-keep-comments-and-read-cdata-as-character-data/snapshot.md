## tokenizes: tokens

```
open[0,6|1,5] comment[6,19|10,16|6,10]<!-- comment[19,45|28,42|19,28]<![CDATA[ close[45,52|47,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,52] name="root" name[1,5] content[6,45] startTag[0,6] endTag[45,52]
    childNodes[0]: Comment[6,19] value=" note "
    childNodes[1]: Text[19,45] value="<child>&value;"
```

## prints {"mode":"beautify"}: code

```
<root><!-- note --><![CDATA[<child>&value;]]></root>
```

## prints {"mode":"minify"}: code

```
<root>&lt;child&gt;&amp;value;</root>
```
