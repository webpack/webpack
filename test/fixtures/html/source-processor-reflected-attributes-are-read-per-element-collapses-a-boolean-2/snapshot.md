## tokenizes: tokens

```
attr[5,14|16,25|15,16|25,26]" open[0,27|1,4] text[27,28] close[28,34|30,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="div" name[1,4] content[27,28] startTag[0,27] endTag[28,34]
        attributes: Attribute[5,26] name="truespeed" value="truespeed" name[5,14] value[16,25]
        childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div truespeed="truespeed">x</div>
```

## prints {"mode":"minify"}: code

```
<div truespeed=truespeed>x</div>
```
