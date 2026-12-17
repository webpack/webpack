## tokenizes: tokens

```
attr[5,18|20,23|19,20|23,24]" open[0,25|1,4] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="img" selfClosing name[1,4] content[25,25] startTag[0,25]
        attributes: Attribute[5,24] name="fetchpriority" value="LOW" name[5,18] value[20,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img fetchpriority="LOW" />
```

## prints {"mode":"minify"}: code

```
<img fetchpriority=low>
```

## prints {"mode":"copy"}: code

```
<img fetchpriority="LOW">
```
