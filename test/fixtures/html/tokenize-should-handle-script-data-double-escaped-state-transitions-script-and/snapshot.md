## tokenizes: tokens

```
open[0,8|1,7] text[8,46] close[46,55|48,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="script" name[1,7] content[8,46] startTag[0,8] endTag[46,55]
        childNodes: Text[8,46] value="<!-- <script> var x = 1; </script> -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> var x = 1; </script> --></script>
```
