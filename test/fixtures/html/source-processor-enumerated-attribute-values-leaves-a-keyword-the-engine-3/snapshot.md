## tokenizes: tokens

```
attr[8,18|20,25|19,20|25,26]" open[0,27|1,7] text[27,28] close[28,37|30,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="button" name[1,7] content[27,28] startTag[0,27] endTag[28,37]
        attributes: Attribute[8,26] name="formtarget" value="_SELF" name[8,18] value[20,25]
        childNodes: Text[27,28] value="b"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button formtarget="_SELF">b</button>
```

## prints {"mode":"minify"}: code

```
<button formtarget=_SELF>b</button>
```
