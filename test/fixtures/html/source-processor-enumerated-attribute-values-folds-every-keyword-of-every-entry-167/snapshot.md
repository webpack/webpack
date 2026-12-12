## tokenizes: tokens

```
attr[6,13|15,25|14,15|25,26]" open[0,27|1,5] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="form" name[1,5] content[27,27] startTag[0,27]
        attributes: Attribute[6,26] name="enctype" value="ZzCustomZz" name[6,13] value[15,25]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form enctype="ZzCustomZz"></form>
```

## prints {"mode":"minify"}: code

```
<form enctype=ZzCustomZz></form>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<form></form>
```

## prints {"mode":"copy"}: code

```
<form enctype="ZzCustomZz">
```
