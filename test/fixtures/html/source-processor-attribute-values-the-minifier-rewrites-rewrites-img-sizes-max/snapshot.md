## tokenizes: tokens

```
attr[5,10|12,41|11,12|41,42]' attr[43,49|51,61|50,51|61,62]' open[0,63|1,4] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,63] name="img" selfClosing name[1,4] content[63,63] startTag[0,63]
        attributes[0]: Attribute[5,42] name="sizes" value=" (max-width: 1px)  1px , 2px " name[5,10] value[12,41]
        attributes[1]: Attribute[43,62] name="srcset" value="a.png 100w" name[43,49] value[51,61]
```

## parses: errors

```
warning[0,63]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img sizes=" (max-width: 1px)  1px , 2px " srcset="a.png 100w" />
```

## prints {"mode":"minify"}: code

```
<img sizes="(max-width: 1px)  1px,2px" srcset='a.png 100w'>
```

## prints {"mode":"copy"}: code

```
<img sizes=' (max-width: 1px)  1px , 2px ' srcset='a.png 100w'>
```
