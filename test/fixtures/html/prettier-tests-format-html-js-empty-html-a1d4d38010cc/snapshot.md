## tokenizes: tokens

```
open[0,8|1,7] close[8,17|10,16] text[17,18] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,17] name="script" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
      childNodes[1]: Text[17,18] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script></script>

```

## prints {"mode":"minify"}: code

```
<script></script>
```
