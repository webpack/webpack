## tokenizes: tokens

```
attr[5,6|8,9|7,8|9,10]' attr[11,12|14,15|13,14|15,16]' open[0,17|1,4] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="div" name[1,4] content[17,17] startTag[0,17]
        attributes[0]: Attribute[5,10] name="a" value="1" name[5,6] value[8,9]
        attributes[1]: Attribute[11,16] name="b" value="2" name[11,12] value[14,15]
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a='1' b='2'></div>
```

## prints {"mode":"minify"}: code

```
<div a=1 b=2></div>
```

## prints {"mode":"copy"}: code

```
<div a='1' b='2'>
```
