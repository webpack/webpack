## tokenizes: tokens

```
attr[5,6|8,8|7,8|8,9]" attr[10,11|13,13|12,13|13,14]' open[0,15|1,4] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="div" name[1,4] content[15,15] startTag[0,15]
        attributes[0]: Attribute[5,9] name="a" name[5,6] value[8,8]
        attributes[1]: Attribute[10,14] name="b" name[10,11] value[13,13]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="" b=''></div>
```

## prints {"mode":"minify"}: code

```
<div a b></div>
```

## prints {"mode":"copy"}: code

```
<div a="" b=''>
```
