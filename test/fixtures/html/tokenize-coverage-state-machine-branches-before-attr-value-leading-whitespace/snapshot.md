## tokenizes: tokens

```
attr[3,6|11,14|10,11|14,15]' open[0,16|1,2] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="a" name[1,2] content[16,16] startTag[0,16]
        attributes: Attribute[3,15] name="foo" value="bar" name[3,6] value[11,14]
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a foo=   'bar'></a>
```

## prints {"mode":"minify"}: code

```
<a foo=bar></a>
```

## prints {"mode":"copy"}: code

```
<a foo=   'bar'>
```
