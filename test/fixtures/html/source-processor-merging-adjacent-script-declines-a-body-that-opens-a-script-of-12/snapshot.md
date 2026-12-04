## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,28|21,27] text[28,47] close[47,56|49,55] end=56
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,56] name="script" name[21,27] content[28,47] startTag[20,28] endTag[47,56]
        childNodes: Text[28,47] value="\u000b\"use strict\";x = 1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
"<script>a()</script><script>\u000b\"use strict\";x = 1</script>"
```

## prints {"mode":"minify","mergeScripts":true}: code

```
"<script>a()</script><script>\u000b\"use strict\";x = 1</script>"
```
