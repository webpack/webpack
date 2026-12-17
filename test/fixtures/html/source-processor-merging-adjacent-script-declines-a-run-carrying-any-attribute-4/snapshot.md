## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,32|33,39] open[20,40|21,27] text[40,43] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,52] name="script" name[21,27] content[40,43] startTag[20,40] endTag[43,52]
        attributes: Attribute[28,39] name="type" value="module" name[28,32] value[33,39]
        childNodes: Text[40,43] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script type="module">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script type=module>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script type=module>b()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script type=module>b()</script>
```
