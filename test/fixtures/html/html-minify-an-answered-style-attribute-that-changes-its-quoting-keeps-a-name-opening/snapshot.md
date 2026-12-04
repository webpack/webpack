## tokenizes: tokens

```
attr[3,8|10,20|9,10|20,21]" warning[22,23]:unexpected-equals-sign-before-attribute-name attr[22,24|-1,-1] open[0,25|1,2] text[25,26] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="p" name[1,2] content[25,26] startTag[0,25]
        attributes[0]: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
        attributes[1]: Attribute[22,24] name="=x" name[22,24]
        childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[22,23]:unexpected-equals-sign-before-attribute-name warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style="color: red" =x>x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red"}},"print":"processAsync"}: code

```
<p style=color:red /=x>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p style=color:red /=x>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```
