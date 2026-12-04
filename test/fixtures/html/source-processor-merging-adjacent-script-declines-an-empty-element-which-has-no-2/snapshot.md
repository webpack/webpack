## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,28|21,27] close[28,37|30,36] open[37,45|38,44] text[45,48] close[48,57|50,56] end=57
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,37] name="script" name[21,27] content[28,28] startTag[20,28] endTag[28,37]
      childNodes[2]: Element[37,57] name="script" name[38,44] content[45,48] startTag[37,45] endTag[48,57]
        childNodes: Text[45,48] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script></script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script></script><script>b()</script>
```
