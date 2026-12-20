## tokenizes: tokens

```
attr[3,7|9,21|8,9|21,22]" open[0,23|1,2] text[23,24] close[24,28|26,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="a" name[1,2] content[23,24] startTag[0,23] endTag[24,28]
        attributes: Attribute[3,22] name="href" value="?a=1&b=2" name[3,7] value[9,21]
        childNodes: Text[23,24] value="t"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="?a=1&amp;b=2">t</a>
```

## prints {"mode":"minify"}: code

```
<a href="?a=1&b=2">t</a>
```
