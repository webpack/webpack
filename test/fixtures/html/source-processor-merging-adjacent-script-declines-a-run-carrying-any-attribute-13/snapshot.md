## tokenizes: tokens

```
attr[8,10|11,12] open[0,13|1,7] text[13,16] close[16,25|18,24] open[25,33|26,32] text[33,36] close[36,45|38,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,25] name="script" name[1,7] content[13,16] startTag[0,13] endTag[16,25]
        attributes: Attribute[8,12] name="id" value="q" name[8,10] value[11,12]
        childNodes: Text[13,16] value="a()"
      childNodes[1]: Element[25,45] name="script" name[26,32] content[33,36] startTag[25,33] endTag[36,45]
        childNodes: Text[33,36] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script id="q">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script id=q>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script id=q>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<script id=q>a()</script><script>b()</script>
```
