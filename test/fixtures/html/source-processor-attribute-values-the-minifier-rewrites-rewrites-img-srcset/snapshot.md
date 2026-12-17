## tokenizes: tokens

```
attr[5,11|13,16|12,13|16,17]' open[0,18|1,4] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="img" selfClosing name[1,4] content[18,18] startTag[0,18]
        attributes: Attribute[5,17] name="srcset" value=" , " name[5,11] value[13,16]
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset=" , " />
```

## prints {"mode":"minify"}: code

```
<img srcset=' , '>
```

## prints {"mode":"copy"}: code

```
<img srcset=' , '>
```
