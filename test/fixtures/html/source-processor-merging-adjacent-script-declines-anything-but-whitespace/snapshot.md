## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,23|21,22] text[23,24] close[24,28|26,27] open[28,36|29,35] text[36,39] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[20,28] name="p" name[21,22] content[23,24] startTag[20,23] endTag[24,28]
        childNodes: Text[23,24] value="x"
      childNodes[1]: Element[28,48] name="script" name[29,35] content[36,39] startTag[28,36] endTag[39,48]
        childNodes: Text[36,39] value="b()"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a()</script><p>x</p><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><p>x</p><script>b()</script>
```
