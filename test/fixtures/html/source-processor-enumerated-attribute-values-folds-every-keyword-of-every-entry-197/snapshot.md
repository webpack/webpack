## tokenizes: tokens

```
attr[5,18|20,24|19,20|24,25]" open[0,26|1,4] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="img" selfClosing name[1,4] content[26,26] startTag[0,26]
        attributes: Attribute[5,25] name="fetchpriority" value="auto" name[5,18] value[20,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img fetchpriority="auto" />
```

## prints {"mode":"minify"}: code

```
<img fetchpriority=auto>
```

## prints {"mode":"copy"}: code

```
<img fetchpriority="auto">
```
