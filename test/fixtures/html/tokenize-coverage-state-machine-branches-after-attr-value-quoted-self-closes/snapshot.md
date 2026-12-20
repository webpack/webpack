## tokenizes: tokens

```
attr[4,7|9,12|8,9|12,13]" open[0,15|1,3|13,14]/ end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="br" selfClosing name[1,3] content[15,15] startTag[0,15]
        attributes: Attribute[4,13] name="foo" value="bar" name[4,7] value[9,12]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br foo="bar" />
```

## prints {"mode":"minify"}: code

```
<br foo=bar>
```

## prints {"mode":"copy"}: code

```
<br foo="bar"/>
```
