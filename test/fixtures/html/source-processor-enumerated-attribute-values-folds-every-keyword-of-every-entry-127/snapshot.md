## tokenizes: tokens

```
attr[8,19|21,31|20,21|31,32]" open[0,33|1,7] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="button" name[1,7] content[33,33] startTag[0,33]
        attributes: Attribute[8,32] name="formenctype" value="ZzCustomZz" name[8,19] value[21,31]
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formenctype="ZzCustomZz"></button>
```

## prints {"mode":"minify"}: code

```
<button formenctype=ZzCustomZz></button>
```

## prints {"mode":"copy"}: code

```
<button formenctype="ZzCustomZz">
```
