## tokenizes: tokens

```
attr[7,15|-1,-1] attr[16,24|-1,-1] attr[25,29|31,35|30,31|35,36]" open[0,37|1,6] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="input" selfClosing name[1,6] content[37,37] startTag[0,37]
        attributes[0]: Attribute[7,15] name="disabled" name[7,15]
        attributes[1]: Attribute[16,24] name="required" name[16,24]
        attributes[2]: Attribute[25,36] name="type" value="text" name[25,29] value[31,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled required type="text" />
```

## prints {"mode":"minify"}: code

```
<input disabled required type=text>
```

## prints {"mode":"copy"}: code

```
<input disabled required type="text">
```
