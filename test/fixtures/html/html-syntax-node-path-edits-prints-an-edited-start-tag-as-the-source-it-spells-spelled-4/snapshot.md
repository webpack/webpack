## tokenizes: tokens

```
attr[7,11|12,16] attr[19,27|-1,-1] attr[28,32|33,34] open[0,35|1,6] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="input" selfClosing name[1,6] content[35,35] startTag[0,35]
        attributes[0]: Attribute[7,16] name="type" value="text" name[7,11] value[12,16]
        attributes[1]: Attribute[19,27] name="disabled" name[19,27]
        attributes[2]: Attribute[28,34] name="name" value="n" name[28,32] value[33,34]
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text" disabled name="n" />
```

## prints {"mode":"copy"}: code

```
<input type=text   disabled name=n>
```

## prints {"mode":"minify"}: code

```
<input type=text disabled name=n>
```
