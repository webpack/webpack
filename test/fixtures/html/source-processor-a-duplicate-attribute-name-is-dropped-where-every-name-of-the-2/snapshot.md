## tokenizes: tokens

```
attr[3,9|11,12|10,11|12,13]" attr[14,20|22,23|21,22|23,24]" open[0,25|1,2] text[25,26] close[26,30|28,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="p" name[1,2] content[25,26] startTag[0,25] endTag[26,30]
        attributes: Attribute[3,13] name="data-x" value="1" name[3,9] value[11,12]
        childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p data-x="1" data-x="2">x</p>
```

## prints {"mode":"minify"}: code

```
<p data-x=1>x
```
