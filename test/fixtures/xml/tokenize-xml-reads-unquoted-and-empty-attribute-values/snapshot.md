## tokenizes: tokens

```
attr[3,4|5,6] attr[7,8|9,9] open[0,10|1,2] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,10] name="a" name[1,2] content[10,10] startTag[0,10]
    attributes[0]: Attribute[3,6] name="b" value="c" name[3,4] value[5,6]
    attributes[1]: Attribute[7,9] name="d" name[7,8] value[9,9]
```

## prints {"mode":"beautify"}: code

```
<a b=c d=></a>
```

## prints {"mode":"minify"}: code

```
<a b="c" d=""/>
```

## prints {"mode":"copy"}: code

```
<a b=c d=>
```
