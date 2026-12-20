## tokenizes: tokens

```
attr[3,4|6,11|5,6|11,12]" open[0,13|1,2] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="a" name[1,2] content[13,13] startTag[0,13]
        attributes: Attribute[3,12] name="b" value="&" name[3,4] value[6,11]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a b="&amp;"></a>
```

## prints {"mode":"minify"}: code

```
<a b=&></a>
```

## prints {"mode":"copy"}: code

```
<a b="&amp;">
```
