## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,32|34,49|33,34|49,50]" open[20,51|21,27] text[51,54] close[54,63|56,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,63] name="script" name[21,27] content[51,54] startTag[20,51] endTag[54,63]
        attributes: Attribute[28,50] name="type" value="text/javascript" name[28,32] value[34,49]
        childNodes: Text[51,54] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script type="text/javascript">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script type=text/javascript>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script type=text/javascript>b()</script>
```
