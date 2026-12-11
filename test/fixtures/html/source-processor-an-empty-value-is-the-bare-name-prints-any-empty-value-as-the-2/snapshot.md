## tokenizes: tokens

```
attr[8,15|17,17|16,17|17,18]" open[0,19|1,7] close[19,28|21,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="iframe" name[1,7] content[19,19] startTag[0,19] endTag[19,28]
        attributes: Attribute[8,18] name="sandbox" name[8,15] value[17,17]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe sandbox=""></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe sandbox></iframe>
```
