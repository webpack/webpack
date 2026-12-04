## tokenizes: tokens

```
attr[8,13|-1,-1] open[0,14|1,7] text[14,17] close[17,26|19,25] open[26,34|27,33] text[34,37] close[37,46|39,45] end=46
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="script" name[1,7] content[14,17] startTag[0,14] endTag[17,26]
        attributes: Attribute[8,13] name="async" name[8,13]
        childNodes: Text[14,17] value="a()"
      childNodes[1]: Element[26,46] name="script" name[27,33] content[34,37] startTag[26,34] endTag[37,46]
        childNodes: Text[34,37] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script async>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script async>a()</script><script>b()</script>
```
