## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,33|-1,-1] open[20,34|21,27] text[34,37] close[37,46|39,45] end=46
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,46] name="script" name[21,27] content[34,37] startTag[20,34] endTag[37,46]
        attributes: Attribute[28,33] name="async" name[28,33]
        childNodes: Text[34,37] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script async>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script async>b()</script>
```
