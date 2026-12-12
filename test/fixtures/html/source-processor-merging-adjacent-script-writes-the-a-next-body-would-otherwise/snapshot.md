## tokenizes: tokens

```
open[0,8|1,7] text[8,17] close[17,26|19,25] open[26,34|27,33] text[34,50] close[50,59|52,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="script" name[1,7] content[8,17] startTag[0,8] endTag[17,26]
        childNodes: Text[8,17] value="var a = 1"
      childNodes[1]: Element[26,59] name="script" name[27,33] content[34,50] startTag[26,34] endTag[50,59]
        childNodes: Text[34,50] value="(function(){})()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>var a = 1</script><script>(function(){})()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var a = 1
;(function(){})()</script>
```
