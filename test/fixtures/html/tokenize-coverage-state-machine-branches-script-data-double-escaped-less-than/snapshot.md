## tokenizes: tokens

```
open[0,8|1,7] text[8,39] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,48] name="script" name[1,7] content[8,39] startTag[0,8] endTag[39,48]
        childNodes: Text[8,39] value="<!-- <script> a<b </script> -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> a<b </script> --></script>
```
