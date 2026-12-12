## tokenizes: tokens

```
attr[6,19|21,22|20,21|22,23]" open[0,24|1,5] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="math" mathml name[1,5] content[24,24] startTag[0,24]
        attributes: Attribute[6,23] name="definitionURL" value="u" name[6,19] value[21,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math definitionurl="u"></math>
```

## prints {"mode":"minify"}: code

```
<math definitionurl=u></math>
```

## prints {"mode":"copy"}: code

```
<math definitionurl="u">
```
