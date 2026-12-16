## tokenizes: tokens

```
attr[5,19|21,47|20,21|47,48]" open[0,49|1,4] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="img" selfClosing name[1,4] content[49,49] startTag[0,49]
        attributes: Attribute[5,48] name="referrerpolicy" value="no-referrer-when-downgrade" name[5,19] value[21,47]
```

## parses: errors

```
warning[0,49]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="no-referrer-when-downgrade" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=no-referrer-when-downgrade>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="no-referrer-when-downgrade">
```
