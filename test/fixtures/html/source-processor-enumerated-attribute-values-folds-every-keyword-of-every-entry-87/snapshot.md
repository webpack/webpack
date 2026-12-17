## tokenizes: tokens

```
attr[5,19|21,45|20,21|45,46]" open[0,47|1,4] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="img" selfClosing name[1,4] content[47,47] startTag[0,47]
        attributes: Attribute[5,46] name="referrerpolicy" value="ORIGIN-WHEN-CROSS-ORIGIN" name[5,19] value[21,45]
```

## parses: errors

```
warning[0,47]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="ORIGIN-WHEN-CROSS-ORIGIN" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=origin-when-cross-origin>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="ORIGIN-WHEN-CROSS-ORIGIN">
```
