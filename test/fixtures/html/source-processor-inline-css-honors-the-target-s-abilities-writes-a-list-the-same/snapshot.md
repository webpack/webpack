## tokenizes: tokens

```
attr[3,8|10,32|9,10|32,33]" open[0,34|1,2] text[34,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="p" name[1,2] content[34,35] startTag[0,34]
        attributes: Attribute[3,33] name="style" value="content:'\\'';color:red" name[3,8] value[10,32]
        childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="content:'\'';color:red">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="content:'\'';color:red">x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 100"]}}}}: code

```
<p style="content:'\'';color:red">x
```

## prints {"mode":"copy"}: code

```
<p style="content:'\'';color:red">x
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false},"renderEmbeddedSource":{"name":"answers","options":{"css":"content:\"'\""}}}: code

```
<p style="content:&quot;'&quot;">x
```
