## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] comment[20,28|24,25|20,24]<!-- open[28,36|29,35] text[36,39] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Comment[20,28] value="c"
      childNodes[2]: Element[28,48] name="script" name[29,35] content[36,39] startTag[28,36] endTag[39,48]
        childNodes: Text[36,39] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><!--c--><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()
;b()</script>
```
