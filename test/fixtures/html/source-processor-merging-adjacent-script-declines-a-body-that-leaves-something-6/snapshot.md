## tokenizes: tokens

```
open[0,8|1,7] text[8,27] close[27,36|29,35] open[36,44|37,43] text[44,47] close[47,56|49,55] end=56
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,36] name="script" name[1,7] content[8,27] startTag[0,8] endTag[27,36]
        childNodes: Text[8,27] value="var s = \"a\" + \"open"
      childNodes[1]: Element[36,56] name="script" name[37,43] content[44,47] startTag[36,44] endTag[47,56]
        childNodes: Text[44,47] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>var s = "a" + "open</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var s = "a" + "open</script><script>b()</script>
```
