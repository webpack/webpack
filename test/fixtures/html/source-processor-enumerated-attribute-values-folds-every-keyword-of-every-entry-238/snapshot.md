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
      childNodes: Element[0,23] name="input" selfClosing name[1,6] content[23,23] startTag[0,23]
        attributes: Attribute[7,22] name="type" value="password" name[7,11] value[13,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="password" />
```

## prints {"mode":"minify"}: code

```
<input type=password>
```

## prints {"mode":"copy"}: code

```
<input type="password">
```
