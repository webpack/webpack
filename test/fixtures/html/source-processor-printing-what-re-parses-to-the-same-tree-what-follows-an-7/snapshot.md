## tokenizes: tokens

```
open[0,8|1,7] text[8,18] end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,18] name="script" name[1,7] content[8,18] startTag[0,8]
        childNodes: Text[8,18] value="<!-- a -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[18,18]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!-- a --></script>
```

## prints {"mode":"beautify"}: code

```
<script><!-- a --></script>
```
