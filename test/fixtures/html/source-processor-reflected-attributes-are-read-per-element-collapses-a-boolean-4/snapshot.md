## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] text[23,24] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="div" name[1,4] content[23,24] startTag[0,23] endTag[24,30]
        attributes: Attribute[5,22] name="compact" value="compact" name[5,12] value[14,21]
        childNodes: Text[23,24] value="x"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div compact="compact">x</div>
```

## prints {"mode":"minify"}: code

```
<div compact=compact>x</div>
```
