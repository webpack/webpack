## tokenizes: tokens

```
attr[3,10|12,20|11,12|20,21]" warning[22,23]:unexpected-solidus-in-tag attr[22,28|29,33] open[0,34|1,2] text[34,35] close[35,39|37,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="a" name[1,2] content[34,35] startTag[0,34] endTag[35,39]
        attributes[0]: Attribute[3,21] name="onclick" value="foo( 1 )" name[3,10] value[12,20]
        attributes[1]: Attribute[22,33] name="data-x" value="MARK" name[22,28] value[29,33]
        childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[22,23]:unexpected-solidus-in-tag warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a onclick="foo( 1 )"/data-x=MARK>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"foo(1)"}}}: code

```
<a onclick=foo(1) data-x=MARK>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: code

```
<a onclick="foo( 1 )" data-x=MARK>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: offers

```
javascript/event-handler:"foo( 1 )"
```
