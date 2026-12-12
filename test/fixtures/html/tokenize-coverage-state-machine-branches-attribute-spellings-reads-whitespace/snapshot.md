## tokenizes: tokens

```
attr[5,6|10,11|9,10|11,12]" open[0,13|1,4] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="div" name[1,4] content[13,13] startTag[0,13]
        attributes: Attribute[5,12] name="a" value="1" name[5,6] value[10,11]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a = "1"></div>
```

## prints {"mode":"minify"}: code

```
<div a=1></div>
```

## prints {"mode":"copy"}: code

```
<div a = "1">
```
