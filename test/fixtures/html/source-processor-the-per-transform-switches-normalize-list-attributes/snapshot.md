## tokenizes: tokens

```
attr[5,10|12,20|11,12|20,21]" open[0,22|1,4] text[22,23] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[22,23] startTag[0,22] endTag[23,29]
        attributes: Attribute[5,21] name="class" value="  b   a " name[5,10] value[12,20]
        childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="b a">x</div>
```

## prints {"mode":"minify","transforms":{"normalizeListAttributes":false}}: code

```
<div class="  b   a ">x</div>
```

## prints {"mode":"copy"}: code

```
<div class="  b   a ">x</div>
```
