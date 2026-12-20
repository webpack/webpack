## tokenizes: tokens

```
attr[5,8|10,20|9,10|20,21]" open[0,22|1,4] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="div" name[1,4] content[22,22] startTag[0,22]
        attributes: Attribute[5,21] name="dir" value="ZzCustomZz" name[5,8] value[10,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div dir="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div dir=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div dir="ZzCustomZz">
```
