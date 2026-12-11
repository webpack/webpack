## tokenizes: tokens

```
attr[8,11|13,22|12,13|22,23]" open[0,24|1,7] close[24,33|26,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="script" name[1,7] content[24,24] startTag[0,24] endTag[24,33]
        attributes: Attribute[8,23] name="src" value="  /a.js  " name[8,11] value[13,22]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script src="  /a.js  "></script>
```

## prints {"mode":"minify"}: code

```
<script src=/a.js></script>
```
