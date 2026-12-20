## tokenizes: tokens

```
open[0,8|1,7] text[8,41] close[41,50|43,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,50] name="script" name[1,7] content[8,41] startTag[0,8] endTag[41,50]
        childNodes: Text[8,41] value="<!-- <script> a-b-c </script> -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> a-b-c </script> --></script>
```
