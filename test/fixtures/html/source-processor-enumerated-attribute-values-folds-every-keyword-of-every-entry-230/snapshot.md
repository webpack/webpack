## tokenizes: tokens

```
attr[7,11|13,19|12,13|19,20]" open[0,21|1,6] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="input" selfClosing name[1,6] content[21,21] startTag[0,21]
        attributes: Attribute[7,20] name="type" value="search" name[7,11] value[13,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="search" />
```

## prints {"mode":"minify"}: code

```
<input type=search>
```

## prints {"mode":"copy"}: code

```
<input type="search">
```
