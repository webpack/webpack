## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,28|21,27] text[28,31] close[31,40|33,39] open[40,48|41,47] text[48,51] close[51,60|53,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,40] name="script" name[21,27] content[28,31] startTag[20,28] endTag[31,40]
        childNodes: Text[28,31] value="b()"
      childNodes[2]: Element[40,60] name="script" name[41,47] content[48,51] startTag[40,48] endTag[51,60]
        childNodes: Text[48,51] value="c()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script>b()</script><script>c()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()
;b()
;c()</script>
```
