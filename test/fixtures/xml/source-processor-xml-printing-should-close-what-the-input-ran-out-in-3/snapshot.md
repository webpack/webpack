## tokenizes: tokens

```
open[0,3|1,2] comment[3,15|12,12|3,12]<![CDATA[ text[15,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,26] name="r" name[1,2] content[3,26] startTag[0,3]
    childNodes: Text[15,26] value="]]>\r"
```

## prints {"mode":"beautify"}: code

```
<r>]]&gt;&#13;</r>
```

## prints {"mode":"copy"}: code

```
<r><![CDATA[]]>]]&gt;&#13;
```
