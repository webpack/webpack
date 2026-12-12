## tokenizes: tokens

```
open[0,8|1,7] text[8,18] close[18,27|20,26] open[27,35|28,34] text[35,38] close[38,47|40,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="script" name[1,7] content[8,18] startTag[0,8] endTag[18,27]
        childNodes: Text[8,18] value="a();null.x"
      childNodes[1]: Element[27,47] name="script" name[28,34] content[35,38] startTag[27,35] endTag[38,47]
        childNodes: Text[35,38] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a();null.x</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a();null.x
;b()</script>
```
