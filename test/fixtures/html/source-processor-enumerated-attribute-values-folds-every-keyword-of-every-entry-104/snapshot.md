## tokenizes: tokens

```
attr[5,23|25,29|24,25|29,30]" open[0,31|1,4] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[31,31] startTag[0,31]
        attributes: Attribute[5,30] name="writingsuggestions" value="TRUE" name[5,23] value[25,29]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div writingsuggestions="TRUE"></div>
```

## prints {"mode":"minify"}: code

```
<div writingsuggestions=true></div>
```

## prints {"mode":"copy"}: code

```
<div writingsuggestions="TRUE">
```
