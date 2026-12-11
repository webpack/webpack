## tokenizes: tokens

```
attr[3,4|-1,-1] attr[5,6|-1,-1] attr[7,8|-1,-1] attr[9,10|-1,-1] attr[11,12|-1,-1] open[0,13|1,2] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,13] name="a" name[1,2] content[13,13] startTag[0,13]
    attributes[0]: Attribute[3,4] name="b" name[3,4]
    attributes[1]: Attribute[5,6] name="c" name[5,6]
    attributes[2]: Attribute[7,8] name="d" name[7,8]
    attributes[3]: Attribute[9,10] name="e" name[9,10]
    attributes[4]: Attribute[11,12] name="f" name[11,12]
```

## prints {"mode":"beautify"}: code

```
<a b"c'd[e?f></a>
```

## prints {"mode":"minify"}: code

```
<a b="" c="" d="" e="" f=""/>
```

## prints {"mode":"copy"}: code

```
<a b"c'd[e?f>
```
