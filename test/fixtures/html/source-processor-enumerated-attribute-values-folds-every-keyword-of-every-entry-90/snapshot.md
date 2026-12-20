## tokenizes: tokens

```
attr[5,19|21,52|20,21|52,53]" open[0,54|1,4] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="img" selfClosing name[1,4] content[54,54] startTag[0,54]
        attributes: Attribute[5,53] name="referrerpolicy" value="strict-origin-when-cross-origin" name[5,19] value[21,52]
```

## parses: errors

```
warning[0,54]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="strict-origin-when-cross-origin" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=strict-origin-when-cross-origin>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="strict-origin-when-cross-origin">
```
