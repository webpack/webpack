## tokenizes: tokens

```
attr[7,11|13,27|12,13|27,28]" open[0,29|1,6] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="input" selfClosing name[1,6] content[29,29] startTag[0,29]
        attributes: Attribute[7,28] name="type" value="DATETIME-LOCAL" name[7,11] value[13,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="DATETIME-LOCAL" />
```

## prints {"mode":"minify"}: code

```
<input type=datetime-local>
```

## prints {"mode":"copy"}: code

```
<input type="DATETIME-LOCAL">
```
