## tokenizes: tokens

```
attr[8,17|18,26] open[0,27|1,7] text[27,30] close[30,39|32,38] open[39,47|40,46] text[47,50] close[50,59|52,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,39] name="script" name[1,7] content[27,30] startTag[0,27] endTag[30,39]
        attributes: Attribute[8,26] name="integrity" value="sha256-x" name[8,17] value[18,26]
        childNodes: Text[27,30] value="a()"
      childNodes[1]: Element[39,59] name="script" name[40,46] content[47,50] startTag[39,47] endTag[50,59]
        childNodes: Text[47,50] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script integrity="sha256-x">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script integrity=sha256-x>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script integrity=sha256-x>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<script integrity=sha256-x>a()</script><script>b()</script>
```
