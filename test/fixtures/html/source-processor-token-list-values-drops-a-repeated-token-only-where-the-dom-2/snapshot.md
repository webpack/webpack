## tokenizes: tokens

```
attr[6,9|11,26|10,11|26,27]" attr[28,32|33,34] open[0,35|1,5] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,35] name="link" selfClosing name[1,5] content[35,35] startTag[0,35]
        attributes[0]: Attribute[6,27] name="rel" value="preload preload" name[6,9] value[11,26]
        attributes[1]: Attribute[28,34] name="href" value="x" name[28,32] value[33,34]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link rel="preload preload" href="x" />
```

## prints {"mode":"minify"}: code

```
<link rel=preload href=x>
```

## prints {"mode":"copy"}: code

```
<link rel="preload preload" href=x>
```
