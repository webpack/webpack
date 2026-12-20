## tokenizes: tokens

```
attr[5,13|15,20|14,15|20,21]" open[0,22|1,4] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="img" selfClosing name[1,4] content[22,22] startTag[0,22]
        attributes: Attribute[5,21] name="decoding" value="async" name[5,13] value[15,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img decoding="async" />
```

## prints {"mode":"minify"}: code

```
<img decoding=async>
```

## prints {"mode":"copy"}: code

```
<img decoding="async">
```
