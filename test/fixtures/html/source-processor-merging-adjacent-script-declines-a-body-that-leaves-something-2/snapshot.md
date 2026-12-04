## tokenizes: tokens

```
open[0,8|1,7] text[8,21] close[21,30|23,29] open[30,38|31,37] text[38,41] close[41,50|43,49] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,30] name="script" name[1,7] content[8,21] startTag[0,8] endTag[21,30]
        childNodes: Text[8,21] value="var s = \"open"
      childNodes[1]: Element[30,50] name="script" name[31,37] content[38,41] startTag[30,38] endTag[41,50]
        childNodes: Text[38,41] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>var s = "open</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var s = "open</script><script>b()</script>
```
