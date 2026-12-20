## tokenizes: tokens

```
open[0,8|1,7] text[8,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,49] name="script" name[1,7] content[8,40] startTag[0,8] endTag[40,49]
        childNodes: Text[8,40] value="<!-- <script> --<x </script> -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> --<x </script> --></script>
```
