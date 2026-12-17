## tokenizes: tokens

```
attr[7,11|13,21|12,13|21,22]" open[0,23|1,6] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="track" selfClosing name[1,6] content[23,23] startTag[0,23]
        attributes: Attribute[7,22] name="kind" value="metadata" name[7,11] value[13,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<track kind="metadata" />
```

## prints {"mode":"minify"}: code

```
<track kind=metadata>
```

## prints {"mode":"copy"}: code

```
<track kind="metadata">
```
