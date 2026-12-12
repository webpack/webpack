## tokenizes: tokens

```
open[0,8|1,7] text[8,37] close[37,46|39,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,46] name="script" name[1,7] content[8,37] startTag[0,8] endTag[37,46]
        childNodes: Text[8,37] value="<!-- <script> x </SCRIPT> -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script> x </SCRIPT> --></script>
```
