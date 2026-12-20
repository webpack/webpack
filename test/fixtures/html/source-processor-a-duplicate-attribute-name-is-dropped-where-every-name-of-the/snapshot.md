## tokenizes: tokens

```
attr[3,4|5,6] attr[7,8|9,10] open[0,11|1,2] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="p" name[1,2] content[11,12] startTag[0,11] endTag[12,16]
        attributes: Attribute[3,6] name="a" value="1" name[3,4] value[5,6]
        childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="1" a="2">x</p>
```

## prints {"mode":"minify"}: code

```
<p a=1>x
```

## prints {"mode":"copy"}: code

```
<p a=1 a=2>x</p>
```
