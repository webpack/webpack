## tokenizes: tokens

```
attr[5,13|15,25|14,15|25,26]" open[0,27|1,4] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="img" selfClosing name[1,4] content[27,27] startTag[0,27]
        attributes: Attribute[5,26] name="decoding" value="ZzCustomZz" name[5,13] value[15,25]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img decoding="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<img decoding=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<img decoding="ZzCustomZz">
```
