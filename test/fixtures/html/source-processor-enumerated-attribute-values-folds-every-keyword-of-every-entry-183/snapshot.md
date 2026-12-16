## tokenizes: tokens

```
attr[5,16|18,33|17,18|33,34]" open[0,35|1,4] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="img" selfClosing name[1,4] content[35,35] startTag[0,35]
        attributes: Attribute[5,34] name="crossorigin" value="use-credentials" name[5,16] value[18,33]
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img crossorigin="use-credentials" />
```

## prints {"mode":"minify"}: code

```
<img crossorigin=use-credentials>
```

## prints {"mode":"copy"}: code

```
<img crossorigin="use-credentials">
```
