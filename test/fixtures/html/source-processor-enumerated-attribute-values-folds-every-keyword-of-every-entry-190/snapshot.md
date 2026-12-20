## tokenizes: tokens

```
attr[5,13|15,19|14,15|19,20]" open[0,21|1,4] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="img" selfClosing name[1,4] content[21,21] startTag[0,21]
        attributes: Attribute[5,20] name="decoding" value="auto" name[5,13] value[15,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img decoding="auto" />
```

## prints {"mode":"minify"}: code

```
<img decoding=auto>
```

## prints {"mode":"copy"}: code

```
<img decoding="auto">
```
