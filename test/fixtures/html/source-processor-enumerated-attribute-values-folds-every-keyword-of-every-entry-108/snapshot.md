## tokenizes: tokens

```
attr[5,23|25,35|24,25|35,36]" open[0,37|1,4] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="div" name[1,4] content[37,37] startTag[0,37]
        attributes: Attribute[5,36] name="writingsuggestions" value="ZzCustomZz" name[5,23] value[25,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div writingsuggestions="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div writingsuggestions=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div writingsuggestions="ZzCustomZz">
```
