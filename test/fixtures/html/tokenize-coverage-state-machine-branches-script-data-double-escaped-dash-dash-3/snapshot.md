## tokenizes: tokens

```
open[0,8|1,7] text[8,31] close[31,40|33,39] text[40,44] close[44,53|46,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,40] name="script" name[1,7] content[8,31] startTag[0,8] endTag[31,40]
        childNodes: Text[8,31] value="<!-- <script> --> back "
      childNodes[1]: Text[40,41] value=" "
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[41,44] value="-->"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[44,53]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> --> back </script> -->
```

## prints {"mode":"minify"}: code

```
<script><!-- <script> --> back </script>-->
```

## prints {"mode":"copy"}: code

```
<script><!-- <script> --> back </script> --></script>
```
