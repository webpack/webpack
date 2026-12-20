## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,34|35,36] open[20,37|21,27] text[37,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,49] name="script" name[21,27] content[37,40] startTag[20,37] endTag[40,49]
        attributes: Attribute[28,36] name="data-x" value="1" name[28,34] value[35,36]
        childNodes: Text[37,40] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script data-x="1">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script data-x=1>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script data-x=1>b()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script data-x=1>b()</script>
```
