## tokenizes: tokens

```
attr[7,11|13,16|12,13|16,17]" open[0,18|1,6] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="input" selfClosing name[1,6] content[18,18] startTag[0,18]
        attributes: Attribute[7,17] name="type" value="URL" name[7,11] value[13,16]
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="URL" />
```

## prints {"mode":"minify"}: code

```
<input type=url>
```

## prints {"mode":"copy"}: code

```
<input type="URL">
```
