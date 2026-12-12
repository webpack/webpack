## tokenizes: tokens

```
attr[7,11|12,18] open[0,19|1,6] open[19,29|20,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[19,29] name="frameset" name[20,28] content[29,29] startTag[19,29]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag warning[19,29]:unexpected-start-tag warning[29,29]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset></frameset>
```

## prints {"mode":"copy"}: code

```
<input type=hidden><frameset>
```
