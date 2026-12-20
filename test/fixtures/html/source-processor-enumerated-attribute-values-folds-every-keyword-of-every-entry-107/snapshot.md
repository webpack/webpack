## tokenizes: tokens

```
attr[5,23|25,30|24,25|30,31]" open[0,32|1,4] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="div" name[1,4] content[32,32] startTag[0,32]
        attributes: Attribute[5,31] name="writingsuggestions" value="false" name[5,23] value[25,30]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div writingsuggestions="false"></div>
```

## prints {"mode":"minify"}: code

```
<div writingsuggestions=false></div>
```

## prints {"mode":"copy"}: code

```
<div writingsuggestions="false">
```
