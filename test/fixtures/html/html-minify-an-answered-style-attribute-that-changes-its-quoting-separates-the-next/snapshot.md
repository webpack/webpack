## tokenizes: tokens

```
attr[3,8|10,20|9,10|20,21]" warning[22,23]:unexpected-solidus-in-tag attr[22,28|29,33] open[0,34|1,2] text[34,35] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="p" name[1,2] content[34,35] startTag[0,34]
        attributes[0]: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
        attributes[1]: Attribute[22,33] name="data-x" value="MARK" name[22,28] value[29,33]
        childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[22,23]:unexpected-solidus-in-tag warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style="color: red"/data-x=MARK>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red"}}}: code

```
<p style=color:red data-x=MARK>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p style=color:red data-x=MARK>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```
