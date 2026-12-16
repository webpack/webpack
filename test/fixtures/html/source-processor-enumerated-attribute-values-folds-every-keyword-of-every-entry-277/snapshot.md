## tokenizes: tokens

```
attr[6,19|21,24|20,21|24,25]" open[0,26|1,5] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="link" selfClosing name[1,5] content[26,26] startTag[0,26]
        attributes: Attribute[6,25] name="fetchpriority" value="LOW" name[6,19] value[21,24]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link fetchpriority="LOW" />
```

## prints {"mode":"minify"}: code

```
<link fetchpriority=low>
```

## prints {"mode":"copy"}: code

```
<link fetchpriority="LOW">
```
