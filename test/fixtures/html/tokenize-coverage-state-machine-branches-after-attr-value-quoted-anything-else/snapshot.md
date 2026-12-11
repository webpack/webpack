## tokenizes: tokens

```
attr[3,6|8,9|7,8|9,10]" warning[10,11]:missing-whitespace-between-attributes attr[10,13|-1,-1] open[0,14|1,2] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="a" name[1,2] content[14,14] startTag[0,14]
        attributes[0]: Attribute[3,10] name="foo" value="x" name[3,6] value[8,9]
        attributes[1]: Attribute[10,13] name="bar" name[10,13]
```

## parses: errors

```
warning[10,11]:missing-whitespace-between-attributes warning[0,14]:expected-doctype-but-got-start-tag warning[14,14]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a foo="x"bar></a>
```

## prints {"mode":"minify"}: code

```
<a foo=x bar></a>
```

## prints {"mode":"copy"}: code

```
<a foo="x"bar>
```
