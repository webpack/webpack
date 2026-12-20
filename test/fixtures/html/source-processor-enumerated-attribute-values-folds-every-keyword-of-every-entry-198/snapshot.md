## tokenizes: tokens

```
attr[5,18|20,30|19,20|30,31]" open[0,32|1,4] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="img" selfClosing name[1,4] content[32,32] startTag[0,32]
        attributes: Attribute[5,31] name="fetchpriority" value="ZzCustomZz" name[5,18] value[20,30]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img fetchpriority="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<img fetchpriority=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<img fetchpriority="ZzCustomZz">
```
