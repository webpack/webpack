## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] text[20,23] open[23,31|24,30] text[31,34] close[34,43|36,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Text[20,23] value="\n  "
      childNodes[2]: Element[23,43] name="script" name[24,30] content[31,34] startTag[23,31] endTag[34,43]
        childNodes: Text[31,34] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script>
  <script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()
;b()</script>
```
