## tokenizes: tokens

```
attr[7,11|13,18|12,13|18,19]" open[0,20|1,6] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="input" selfClosing name[1,6] content[20,20] startTag[0,20]
        attributes: Attribute[7,19] name="type" value="RANGE" name[7,11] value[13,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="RANGE" />
```

## prints {"mode":"minify"}: code

```
<input type=range>
```

## prints {"mode":"copy"}: code

```
<input type="RANGE">
```
