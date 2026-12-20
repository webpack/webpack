## tokenizes: tokens

```
attr[6,9|10,17] attr[18,29|31,53|30,31|53,54]' open[0,55|1,5] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="link" selfClosing name[1,5] content[55,55] startTag[0,55]
        attributes[0]: Attribute[6,17] name="rel" value="preload" name[6,9] value[10,17]
        attributes[1]: Attribute[18,54] name="imagesrcset" value="a.png  100w,b.png 200w" name[18,29] value[31,53]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,55]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link rel="preload" imagesrcset="a.png 100w, b.png 200w" />
```

## prints {"mode":"minify"}: code

```
<link rel=preload imagesrcset="a.png 100w,b.png 200w">
```

## prints {"mode":"copy"}: code

```
<link rel=preload imagesrcset='a.png  100w,b.png 200w'>
```
