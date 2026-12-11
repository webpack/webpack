## tokenizes: tokens

```
attr[8,12|14,29|13,14|29,30]" open[0,31|1,7] text[31,34] close[34,43|36,42] open[43,51|44,50] text[51,54] close[54,63|56,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,43] name="script" name[1,7] content[31,34] startTag[0,31] endTag[34,43]
        attributes: Attribute[8,30] name="type" value="text/javascript" name[8,12] value[14,29]
        childNodes: Text[31,34] value="a()"
      childNodes[1]: Element[43,63] name="script" name[44,50] content[51,54] startTag[43,51] endTag[54,63]
        childNodes: Text[51,54] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/javascript">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script type=text/javascript>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script type=text/javascript>a()</script><script>b()</script>
```
