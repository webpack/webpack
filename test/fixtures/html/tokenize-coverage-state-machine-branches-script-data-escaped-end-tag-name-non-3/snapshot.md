## tokenizes: tokens

```
open[0,8|1,7] text[8,19] close[19,28|21,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,28] name="script" name[1,7] content[8,19] startTag[0,8] endTag[19,28]
        childNodes: Text[8,19] value="<!-- </div>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- </div></script>
```
