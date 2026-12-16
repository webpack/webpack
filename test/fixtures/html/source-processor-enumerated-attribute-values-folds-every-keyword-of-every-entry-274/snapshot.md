## tokenizes: tokens

```
attr[6,17|19,29|18,19|29,30]" open[0,31|1,5] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,31] name="link" selfClosing name[1,5] content[31,31] startTag[0,31]
        attributes: Attribute[6,30] name="crossorigin" value="ZzCustomZz" name[6,17] value[19,29]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link crossorigin="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<link crossorigin=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<link crossorigin="ZzCustomZz">
```
