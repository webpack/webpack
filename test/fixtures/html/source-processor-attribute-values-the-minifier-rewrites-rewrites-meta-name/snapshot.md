## tokenizes: tokens

```
attr[6,10|11,22] attr[23,30|32,39|31,32|39,40]' open[0,41|1,5] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,41] name="meta" selfClosing name[1,5] content[41,41] startTag[0,41]
        attributes[0]: Attribute[6,22] name="name" value="description" name[6,10] value[11,22]
        attributes[1]: Attribute[23,40] name="content" value=" a = 1 " name[23,30] value[32,39]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta name="description" content=" a = 1 " />
```

## prints {"mode":"minify"}: code

```
<meta name=description content=' a = 1 '>
```

## prints {"mode":"copy"}: code

```
<meta name=description content=' a = 1 '>
```
