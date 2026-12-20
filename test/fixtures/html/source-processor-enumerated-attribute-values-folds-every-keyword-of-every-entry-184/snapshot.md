## tokenizes: tokens

```
attr[5,16|18,28|17,18|28,29]" open[0,30|1,4] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="img" selfClosing name[1,4] content[30,30] startTag[0,30]
        attributes: Attribute[5,29] name="crossorigin" value="ZzCustomZz" name[5,16] value[18,28]
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img crossorigin="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<img crossorigin=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<img crossorigin="ZzCustomZz">
```
