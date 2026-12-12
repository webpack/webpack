## tokenizes: tokens

```
attr[5,6|8,9|7,8|9,10]' open[0,11|1,4] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="div" name[1,4] content[11,11] startTag[0,11]
        attributes: Attribute[5,10] name="a" value="1" name[5,6] value[8,9]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a='1'></div>
```

## prints {"mode":"minify"}: code

```
<div a=1></div>
```

## prints {"mode":"copy"}: code

```
<div a='1'>
```
