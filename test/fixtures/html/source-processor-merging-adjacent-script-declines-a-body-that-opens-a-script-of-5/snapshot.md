## tokenizes: tokens

```
open[0,8|1,7] text[8,30] close[30,39|32,38] open[39,47|40,46] text[47,50] close[50,59|52,58] end=59
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,39] name="script" name[1,7] content[8,30] startTag[0,8] endTag[30,39]
        childNodes: Text[8,30] value="a() // c var s = \"open"
      childNodes[1]: Element[39,59] name="script" name[40,46] content[47,50] startTag[39,47] endTag[50,59]
        childNodes: Text[47,50] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a() // c var s = "open</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a() // c var s = "open</script><script>b()</script>
```
