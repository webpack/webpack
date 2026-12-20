## tokenizes: tokens

```
attr[7,14|16,23|15,16|23,24]" attr[25,33|35,35|34,35|35,36]" open[0,37|1,6] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="input" selfClosing name[1,6] content[37,37] startTag[0,37]
        attributes[0]: Attribute[7,24] name="checked" value="checked" name[7,14] value[16,23]
        attributes[1]: Attribute[25,36] name="disabled" name[25,33] value[35,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input checked="checked" disabled="" />
```

## prints {"mode":"minify"}: code

```
<input checked disabled>
```

## prints {"mode":"copy"}: code

```
<input checked="checked" disabled="">
```
