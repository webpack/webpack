## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] warning[18,19]:unexpected-equals-sign-before-attribute-name attr[18,20|-1,-1] attr[21,22|23,24] warning[25,26]:unexpected-equals-sign-before-attribute-name attr[25,27|-1,-1] open[15,28|16,17] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,28] name="p" name[16,17] content[28,28] startTag[15,28]
        attributes[0]: Attribute[18,20] name="=x" name[18,20]
        attributes[1]: Attribute[21,24] name="a" value="b" name[21,22] value[23,24]
        attributes[2]: Attribute[25,27] name="=c" name[25,27]
```

## parses: errors

```
warning[18,19]:unexpected-equals-sign-before-attribute-name warning[25,26]:unexpected-equals-sign-before-attribute-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p =x a=b =c></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p =x a=b =c>
```

## prints {"mode":"copy"}: code

```
<!doctype html><p =x a=b =c>
```
