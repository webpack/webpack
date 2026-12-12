## tokenizes: tokens

```
open[0,8|1,7] text[8,29] close[29,38|31,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="script" name[1,7] content[8,29] startTag[0,8] endTag[29,38]
        childNodes: Text[8,29] value="<!--<script></script>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!--<script></script></script>
```
