## tokenizes: tokens

```
attr[5,11|13,23|12,13|23,24]" open[0,25|1,4] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[25,25] startTag[0,25]
        attributes: Attribute[5,24] name="hidden" value="ZzCustomZz" name[5,11] value[13,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div hidden="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div hidden=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div hidden="ZzCustomZz">
```
