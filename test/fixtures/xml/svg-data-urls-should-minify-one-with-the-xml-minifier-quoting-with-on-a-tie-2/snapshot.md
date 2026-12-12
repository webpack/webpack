## tokenizes: tokens

```
attr[6,7|9,10|8,9|10,11]" attr[12,13|15,16|14,15|16,17]' open[0,20|1,4|18,19]/ end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,20] name="svg" selfClosing name[1,4] content[20,20] startTag[0,20]
    attributes[0]: Attribute[6,11] name="a" value="'" name[6,7] value[9,10]
    attributes[1]: Attribute[12,17] name="b" value="x" name[12,13] value[15,16]
```

## prints {"mode":"beautify"}: code

```
<svg a="'" b='x'/>
```

## prints {"mode":"minify"}: code

```
<svg a="'" b="x"/>
```

## prints {"mode":"copy"}: code

```
<svg  a="'" b='x' />
```
