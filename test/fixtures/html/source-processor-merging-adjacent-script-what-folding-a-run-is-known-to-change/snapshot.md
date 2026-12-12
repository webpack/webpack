## tokenizes: tokens

```
open[0,8|1,7] text[8,21] close[21,30|23,29] open[30,38|31,37] text[38,52] close[52,61|54,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,30] name="script" name[1,7] content[8,21] startTag[0,8] endTag[21,30]
        childNodes: Text[8,21] value="log(typeof f)"
      childNodes[1]: Element[30,61] name="script" name[31,37] content[38,52] startTag[30,38] endTag[52,61]
        childNodes: Text[38,52] value="function f(){}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>log(typeof f)</script><script>function f(){}</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>log(typeof f)
;function f(){}</script>
```
