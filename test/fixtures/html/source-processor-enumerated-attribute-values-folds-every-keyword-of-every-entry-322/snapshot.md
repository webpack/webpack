## tokenizes: tokens

```
attr[7,11|13,25|12,13|25,26]" open[0,27|1,6] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="track" selfClosing name[1,6] content[27,27] startTag[0,27]
        attributes: Attribute[7,26] name="kind" value="descriptions" name[7,11] value[13,25]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<track kind="descriptions" />
```

## prints {"mode":"minify"}: code

```
<track kind=descriptions>
```

## prints {"mode":"copy"}: code

```
<track kind="descriptions">
```
