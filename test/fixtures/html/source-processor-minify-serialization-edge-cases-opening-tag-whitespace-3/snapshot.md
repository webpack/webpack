## tokenizes: tokens

```
attr[5,6|-1,-1] attr[9,10|-1,-1] attr[13,14|-1,-1] open[0,15|1,2] text[15,16] close[16,20|18,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[15,16] startTag[0,15] endTag[16,20]
        attributes[0]: Attribute[5,6] name="a" name[5,6]
        attributes[1]: Attribute[9,10] name="b" name[9,10]
        attributes[2]: Attribute[13,14] name="c" name[13,14]
        childNodes: Text[15,16] value="t"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a b c>t</p>
```

## prints {"mode":"minify"}: code

```
<p a b c>t
```

## prints {"mode":"copy"}: code

```
<p   a   b   c>t</p>
```
