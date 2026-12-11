## tokenizes: tokens

```
open[0,8|1,7] text[8,26] close[26,35|28,34] open[35,43|36,42] text[43,46] close[46,55|48,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,35] name="script" name[1,7] content[8,26] startTag[0,8] endTag[26,35]
        childNodes: Text[8,26] value="var t = `${ \"x\" }`"
      childNodes[1]: Element[35,55] name="script" name[36,42] content[43,46] startTag[35,43] endTag[46,55]
        childNodes: Text[43,46] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>var t = `${ "x" }`</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var t = `${ "x" }`
;b()</script>
```
