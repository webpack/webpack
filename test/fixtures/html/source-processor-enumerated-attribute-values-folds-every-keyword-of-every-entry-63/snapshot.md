## tokenizes: tokens

```
attr[5,14|16,23|15,16|23,24]" open[0,25|1,4] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[25,25] startTag[0,25]
        attributes: Attribute[5,24] name="inputmode" value="NUMERIC" name[5,14] value[16,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div inputmode="NUMERIC"></div>
```

## prints {"mode":"minify"}: code

```
<div inputmode=numeric></div>
```

## prints {"mode":"copy"}: code

```
<div inputmode="NUMERIC">
```
