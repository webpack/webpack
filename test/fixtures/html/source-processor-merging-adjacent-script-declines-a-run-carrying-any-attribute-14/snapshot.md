## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,30|31,32] open[20,33|21,27] text[33,36] close[36,45|38,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,45] name="script" name[21,27] content[33,36] startTag[20,33] endTag[36,45]
        attributes: Attribute[28,32] name="id" value="q" name[28,30] value[31,32]
        childNodes: Text[33,36] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script id="q">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script id=q>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script id=q>b()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script id=q>b()</script>
```
