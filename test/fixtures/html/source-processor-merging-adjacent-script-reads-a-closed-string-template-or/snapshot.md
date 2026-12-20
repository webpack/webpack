## tokenizes: tokens

```
open[0,8|1,7] text[8,28] close[28,37|30,36] open[37,45|38,44] text[45,48] close[48,57|50,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,37] name="script" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Text[8,28] value="var s = \"a</script'\""
      childNodes[1]: Element[37,57] name="script" name[38,44] content[45,48] startTag[37,45] endTag[48,57]
        childNodes: Text[45,48] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>var s = "a</script'"</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var s = "a</script'"
;b()</script>
```
