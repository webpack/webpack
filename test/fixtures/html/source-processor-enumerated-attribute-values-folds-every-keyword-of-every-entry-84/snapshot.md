## tokenizes: tokens

```
attr[5,19|21,27|20,21|27,28]" open[0,29|1,4] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="img" selfClosing name[1,4] content[29,29] startTag[0,29]
        attributes: Attribute[5,28] name="referrerpolicy" value="origin" name[5,19] value[21,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="origin" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=origin>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="origin">
```
