## tokenizes: tokens

```
attr[5,17|19,23|18,19|23,24]" open[0,25|1,4] text[25,26] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="div" name[1,4] content[25,26] startTag[0,25] endTag[26,32]
        attributes: Attribute[5,24] name="scrollamount" value="0010" name[5,17] value[19,23]
        childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div scrollamount="0010">x</div>
```

## prints {"mode":"minify"}: code

```
<div scrollamount=0010>x</div>
```
