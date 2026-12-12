## tokenizes: tokens

```
attr[5,17|19,27|18,19|27,28]" open[0,29|1,4] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[29,29] startTag[0,29]
        attributes: Attribute[5,28] name="enterkeyhint" value="PREVIOUS" name[5,17] value[19,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div enterkeyhint="PREVIOUS"></div>
```

## prints {"mode":"minify"}: code

```
<div enterkeyhint=previous></div>
```

## prints {"mode":"copy"}: code

```
<div enterkeyhint="PREVIOUS">
```
