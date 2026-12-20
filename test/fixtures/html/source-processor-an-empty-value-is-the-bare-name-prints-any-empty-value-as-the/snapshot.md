## tokenizes: tokens

```
attr[5,10|12,12|11,12|12,13]" attr[14,18|20,20|19,20|20,21]" attr[22,28|30,30|29,30|30,31]' open[0,32|1,4] text[32,33] close[33,39|35,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="div" name[1,4] content[32,33] startTag[0,32] endTag[33,39]
        attributes[0]: Attribute[5,13] name="title" name[5,10] value[12,12]
        attributes[1]: Attribute[14,21] name="lang" name[14,18] value[20,20]
        attributes[2]: Attribute[22,31] name="data-x" name[22,28] value[30,30]
        childNodes: Text[32,33] value="x"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div title="" lang="" data-x="">x</div>
```

## prints {"mode":"minify"}: code

```
<div title lang data-x>x</div>
```

## prints {"mode":"copy"}: code

```
<div title="" lang="" data-x=''>x</div>
```
