## tokenizes: tokens

```
attr[10,18|-1,-1] open[0,19|1,6] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="input" selfClosing name[1,6] content[19,19] startTag[0,19]
        attributes: Attribute[10,18] name="disabled" name[10,18]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled />
```

## prints {"mode":"copy"}: code

```
<input    disabled>
```

## prints {"mode":"minify"}: code

```
<input disabled>
```
