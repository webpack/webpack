## tokenizes: tokens

```
attr[5,13|15,25|14,15|25,26]" attr[27,30|32,33|31,32|33,34]" open[0,35|1,4] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="img" selfClosing name[1,4] content[35,35] startTag[0,35]
        attributes[0]: Attribute[5,26] name="decoding" value="ZzCustomZz" name[5,13] value[15,25]
        attributes[1]: Attribute[27,34] name="alt" value="a" name[27,30] value[32,33]
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img decoding="ZzCustomZz" alt="a" />
```

## prints {"mode":"minify"}: code

```
<img decoding=ZzCustomZz alt=a>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<img decoding=ZzCustomZz alt=a>
```

## prints {"mode":"copy"}: code

```
<img decoding="ZzCustomZz" alt="a">
```
