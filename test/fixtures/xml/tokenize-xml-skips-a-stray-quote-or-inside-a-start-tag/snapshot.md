## tokenizes: tokens

```
attr[7,8|-1,-1] open[0,9|1,2] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,9] name="a" name[1,2] content[9,9] startTag[0,9]
    attributes: Attribute[7,8] name="b" name[7,8]
```

## prints {"mode":"beautify"}: code

```
<a / "=b></a>
```

## prints {"mode":"minify"}: code

```
<a b=""/>
```

## prints {"mode":"copy"}: code

```
<a / "=b>
```
