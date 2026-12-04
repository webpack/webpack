## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,28|21,27] text[28,51] close[51,60|53,59] end=60
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,60] name="script" name[21,27] content[28,51] startTag[20,28] endTag[51,60]
        childNodes: Text[28,51] value="#!/usr/bin/env node\nb()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script>#!/usr/bin/env node
b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script>#!/usr/bin/env node
b()</script>
```
