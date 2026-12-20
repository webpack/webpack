## tokenizes: tokens

```
attr[6,19|21,31|20,21|31,32]" open[0,33|1,5] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="link" selfClosing name[1,5] content[33,33] startTag[0,33]
        attributes: Attribute[6,32] name="fetchpriority" value="ZzCustomZz" name[6,19] value[21,31]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link fetchpriority="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<link fetchpriority=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<link fetchpriority="ZzCustomZz">
```
