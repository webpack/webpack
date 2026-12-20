## tokenizes: tokens

```
attr[6,9|11,46|10,11|46,47]" attr[48,52|53,54] open[0,55|1,5] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="link" selfClosing name[1,5] content[55,55] startTag[0,55]
        attributes[0]: Attribute[6,47] name="rel" value="preload {{extra}} preload {{extra}}" name[6,9] value[11,46]
        attributes[1]: Attribute[48,54] name="href" value="x" name[48,52] value[53,54]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,55]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link rel="preload {{extra}} preload {{extra}}" href="x" />
```

## prints {"mode":"minify"}: code

```
<link rel="preload {{extra}} preload {{extra}}" href=x>
```

## prints {"mode":"copy"}: code

```
<link rel="preload {{extra}} preload {{extra}}" href=x>
```
