## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,37|38,46] open[20,47|21,27] text[47,50] close[50,59|52,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,59] name="script" name[21,27] content[47,50] startTag[20,47] endTag[50,59]
        attributes: Attribute[28,46] name="integrity" value="sha256-x" name[28,37] value[38,46]
        childNodes: Text[47,50] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script integrity="sha256-x">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script integrity=sha256-x>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script integrity=sha256-x>b()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script integrity=sha256-x>b()</script>
```
