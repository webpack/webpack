## tokenizes: tokens

```
attr[8,18|20,26|19,20|26,27]" open[0,28|1,7] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="button" name[1,7] content[28,28] startTag[0,28]
        attributes: Attribute[8,27] name="formmethod" value="DIALOG" name[8,18] value[20,26]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formmethod="DIALOG"></button>
```

## prints {"mode":"minify"}: code

```
<button formmethod=dialog></button>
```

## prints {"mode":"copy"}: code

```
<button formmethod="DIALOG">
```
