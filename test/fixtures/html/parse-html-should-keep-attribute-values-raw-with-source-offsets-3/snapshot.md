## tokenizes: tokens

```
attr[3,7|9,18|8,9|18,19]" open[0,20|1,2] text[20,21] close[21,25|23,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="a" name[1,2] content[20,21] startTag[0,20] endTag[21,25]
        attributes: Attribute[3,19] name="href" value="test.html" name[3,7] value[9,18]
        childNodes: Text[20,21] value="x"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="test.html">x</a>
```

## prints {"mode":"minify"}: code

```
<a href=test.html>x</a>
```
