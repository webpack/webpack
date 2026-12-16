## tokenizes: tokens

```
attr[5,11|13,37|12,13|37,38]' open[0,39|1,4] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="img" selfClosing name[1,4] content[39,39] startTag[0,39]
        attributes: Attribute[5,38] name="srcset" value="  a.png 1x,  b.png   2x " name[5,11] value[13,37]
```

## parses: errors

```
warning[0,39]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset="a.png 1x, b.png 2x" />
```

## prints {"mode":"minify"}: code

```
<img srcset="a.png 1x,b.png 2x">
```

## prints {"mode":"minify","transforms":{"normalizeListAttributes":false}}: code

```
<img srcset='  a.png 1x,  b.png   2x '>
```

## prints {"mode":"copy"}: code

```
<img srcset='  a.png 1x,  b.png   2x '>
```
