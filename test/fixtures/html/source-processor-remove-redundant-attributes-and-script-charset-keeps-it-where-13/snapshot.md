## tokenizes: tokens

```
attr[8,15|17,22|16,17|22,23]" attr[24,27|29,33|28,29|33,34]" open[0,35|1,7] close[35,44|37,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,44] name="script" name[1,7] content[35,35] startTag[0,35] endTag[35,44]
        attributes[0]: Attribute[8,23] name="charset" value="utf-8" name[8,15] value[17,22]
        attributes[1]: Attribute[24,34] name="src" value="a.js" name[24,27] value[29,33]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script charset="utf-8" src="a.js"></script>
```

## prints {"mode":"minify"}: code

```
<script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<script charset=utf-8 src=a.js></script>
```
