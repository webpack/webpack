## tokenizes: tokens

```
attr[8,14|15,16] open[0,17|1,7] text[17,20] close[20,29|22,28] open[29,37|30,36] text[37,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,29] name="script" name[1,7] content[17,20] startTag[0,17] endTag[20,29]
        attributes: Attribute[8,16] name="data-x" value="1" name[8,14] value[15,16]
        childNodes: Text[17,20] value="a()"
      childNodes[1]: Element[29,49] name="script" name[30,36] content[37,40] startTag[29,37] endTag[40,49]
        childNodes: Text[37,40] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script data-x="1">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script data-x=1>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script data-x=1>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<script data-x=1>a()</script><script>b()</script>
```
