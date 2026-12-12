## tokenizes: tokens

```
attr[3,6|-1,-1] attr[7,10|-1,-1] open[0,11|1,2] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes[0]: Attribute[3,6] name="foo" name[3,6]
        attributes[1]: Attribute[7,10] name="bar" name[7,10]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a foo bar></a>
```

## prints {"mode":"copy"}: code

```
<a foo bar>
```
