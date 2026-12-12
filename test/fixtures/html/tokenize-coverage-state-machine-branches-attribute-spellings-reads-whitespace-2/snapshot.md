## tokenizes: tokens

```
attr[5,6|9,10|8,9|10,11]' open[0,12|1,4] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="div" name[1,4] content[12,12] startTag[0,12]
        attributes: Attribute[5,11] name="a" value="1" name[5,6] value[9,10]
```

## parses: errors

```
warning[0,12]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a= '1'></div>
```

## prints {"mode":"minify"}: code

```
<div a=1></div>
```

## prints {"mode":"copy"}: code

```
<div a= '1'>
```
