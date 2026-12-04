## tokenizes: tokens

```
open[0,8|1,7] text[8,25] close[25,34|27,33] open[34,42|35,41] text[42,45] close[45,54|47,53] end=54
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,34] name="script" name[1,7] content[8,25] startTag[0,8] endTag[25,34]
        childNodes: Text[8,25] value="var s = `open${1}"
      childNodes[1]: Element[34,54] name="script" name[35,41] content[42,45] startTag[34,42] endTag[45,54]
        childNodes: Text[42,45] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>var s = `open${1}</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>var s = `open${1}</script><script>b()</script>
```
