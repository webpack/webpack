## tokenizes: tokens

```
open[0,8|1,7] text[8,24] close[24,33|26,32] open[33,41|34,40] text[41,44] close[44,53|46,52] end=53
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,33] name="script" name[1,7] content[8,24] startTag[0,8] endTag[24,33]
        childNodes: Text[8,24] value="\"use strict\";a()"
      childNodes[1]: Element[33,53] name="script" name[34,40] content[41,44] startTag[33,41] endTag[44,53]
        childNodes: Text[41,44] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>"use strict";a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>"use strict";a()</script><script>b()</script>
```
