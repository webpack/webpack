## tokenizes: tokens

```
attr[6,7|8,9] open[0,10|1,5] close[10,17|12,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="span" name[1,5] content[10,10] startTag[0,10] endTag[10,17]
        attributes: Attribute[6,9] name="b" value="c" name[6,7] value[8,9]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span b="c"></span>
```

## prints {"mode":"minify"}: code

```
<span b=c></span>
```

## prints {"mode":"copy"}: code

```
<span b=c></span>
```
