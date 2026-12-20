## tokenizes: tokens

```
attr[8,15|17,22|16,17|22,23]" open[0,24|1,7] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="iframe" name[1,7] content[24,24] startTag[0,24]
        attributes: Attribute[8,23] name="loading" value="EAGER" name[8,15] value[17,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<iframe loading="EAGER"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe loading=eager></iframe>
```

## prints {"mode":"copy"}: code

```
<iframe loading="EAGER">
```
