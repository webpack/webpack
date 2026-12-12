## tokenizes: tokens

```
attr[3,4|6,6|5,6|6,7]" open[0,8|1,2] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="a" name[1,2] content[8,8] startTag[0,8]
        attributes: Attribute[3,7] name="b" name[3,4] value[6,6]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,8]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a b=""></a>
```

## prints {"mode":"minify"}: code

```
<a b></a>
```

## prints {"mode":"copy"}: code

```
<a b="">
```
