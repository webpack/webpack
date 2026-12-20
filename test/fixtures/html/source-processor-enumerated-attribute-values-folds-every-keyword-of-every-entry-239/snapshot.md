## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" open[0,19|1,6] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="input" selfClosing name[1,6] content[19,19] startTag[0,19]
        attributes: Attribute[7,18] name="type" value="DATE" name[7,11] value[13,17]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="DATE" />
```

## prints {"mode":"minify"}: code

```
<input type=date>
```

## prints {"mode":"copy"}: code

```
<input type="DATE">
```
