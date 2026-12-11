## tokenizes: tokens

```
warning[6,7]:unexpected-character-in-attribute-name attr[5,8|10,11|9,10|11,12]" open[0,13|1,4] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="div" name[1,4] content[13,13] startTag[0,13]
        attributes: Attribute[5,12] name="a\"b" value="1" name[5,8] value[10,11]
```

## parses: errors

```
warning[6,7]:unexpected-character-in-attribute-name warning[0,13]:expected-doctype-but-got-start-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a"b="1"></div>
```

## prints {"mode":"minify"}: code

```
<div a"b=1></div>
```

## prints {"mode":"copy"}: code

```
<div a"b="1">
```
