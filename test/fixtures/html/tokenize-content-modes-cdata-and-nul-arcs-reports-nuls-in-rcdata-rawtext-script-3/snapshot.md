## tokenizes: tokens

```
open[0,8|1,7] warning[14,15]:unexpected-null-character text[8,20] close[20,29|22,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="script" name[1,7] content[8,20] startTag[0,8] endTag[20,29]
        childNodes: Text[8,20] value="<!-- a�b -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[14,15]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!-- a�b --></script>
```

## prints {"mode":"copy"}: code

```
"<script><!-- a\u0000b --></script>"
```
