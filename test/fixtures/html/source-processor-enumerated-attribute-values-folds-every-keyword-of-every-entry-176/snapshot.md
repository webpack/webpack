## tokenizes: tokens

```
attr[8,15|17,21|16,17|21,22]" open[0,23|1,7] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="iframe" name[1,7] content[23,23] startTag[0,23]
        attributes: Attribute[8,22] name="loading" value="lazy" name[8,15] value[17,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[23,23]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<iframe loading="lazy"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe loading=lazy></iframe>
```

## prints {"mode":"copy"}: code

```
<iframe loading="lazy">
```
