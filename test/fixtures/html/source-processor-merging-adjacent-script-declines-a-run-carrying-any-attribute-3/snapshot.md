## tokenizes: tokens

```
attr[8,12|13,19] open[0,20|1,7] text[20,23] close[23,32|25,31] open[32,40|33,39] text[40,43] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,32] name="script" name[1,7] content[20,23] startTag[0,20] endTag[23,32]
        attributes: Attribute[8,19] name="type" value="module" name[8,12] value[13,19]
        childNodes: Text[20,23] value="a()"
      childNodes[1]: Element[32,52] name="script" name[33,39] content[40,43] startTag[32,40] endTag[43,52]
        childNodes: Text[40,43] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="module">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script type=module>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script type=module>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<script type=module>a()</script><script>b()</script>
```
