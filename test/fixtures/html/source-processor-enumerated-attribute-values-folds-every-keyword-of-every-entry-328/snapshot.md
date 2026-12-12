## tokenizes: tokens

```
attr[7,18|20,29|19,20|29,30]" open[0,31|1,6] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="video" name[1,6] content[31,31] startTag[0,31]
        attributes: Attribute[7,30] name="crossorigin" value="ANONYMOUS" name[7,18] value[20,29]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<video crossorigin="ANONYMOUS"></video>
```

## prints {"mode":"minify"}: code

```
<video crossorigin=anonymous></video>
```

## prints {"mode":"copy"}: code

```
<video crossorigin="ANONYMOUS">
```
