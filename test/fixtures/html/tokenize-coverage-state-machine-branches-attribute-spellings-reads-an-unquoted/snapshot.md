## tokenizes: tokens

```
attr[5,6|7,8] attr[9,10|11,12] open[0,13|1,4] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="div" name[1,4] content[13,13] startTag[0,13]
        attributes[0]: Attribute[5,8] name="a" value="1" name[5,6] value[7,8]
        attributes[1]: Attribute[9,12] name="b" value="2" name[9,10] value[11,12]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="1" b="2"></div>
```

## prints {"mode":"copy"}: code

```
<div a=1 b=2>
```

## prints {"mode":"minify"}: code

```
<div a=1 b=2></div>
```
