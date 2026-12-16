## tokenizes: tokens

```
attr[5,11|13,28|12,13|28,29]' open[0,30|1,4] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="img" selfClosing name[1,4] content[30,30] startTag[0,30]
        attributes: Attribute[5,29] name="srcset" value="a.png, b.png 2x" name[5,11] value[13,28]
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset="a.png, b.png 2x" />
```

## prints {"mode":"minify"}: code

```
<img srcset='a.png, b.png 2x'>
```

## prints {"mode":"copy"}: code

```
<img srcset='a.png, b.png 2x'>
```
