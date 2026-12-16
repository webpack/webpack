## tokenizes: tokens

```
attr[5,11|13,29|12,13|29,30]' open[0,31|1,4] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="img" selfClosing name[1,4] content[31,31] startTag[0,31]
        attributes: Attribute[5,30] name="srcset" value="a.png 1x , b.png" name[5,11] value[13,29]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset="a.png 1x, b.png" />
```

## prints {"mode":"minify"}: code

```
<img srcset="a.png 1x,b.png">
```

## prints {"mode":"copy"}: code

```
<img srcset='a.png 1x , b.png'>
```
