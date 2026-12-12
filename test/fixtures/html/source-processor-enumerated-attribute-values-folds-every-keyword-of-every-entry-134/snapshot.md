## tokenizes: tokens

```
attr[8,18|20,30|19,20|30,31]" open[0,32|1,7] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="button" name[1,7] content[32,32] startTag[0,32]
        attributes: Attribute[8,31] name="formmethod" value="ZzCustomZz" name[8,18] value[20,30]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formmethod="ZzCustomZz"></button>
```

## prints {"mode":"minify"}: code

```
<button formmethod=ZzCustomZz></button>
```

## prints {"mode":"copy"}: code

```
<button formmethod="ZzCustomZz">
```
