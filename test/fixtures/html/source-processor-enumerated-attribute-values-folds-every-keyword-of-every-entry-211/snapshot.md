## tokenizes: tokens

```
attr[7,17|19,22|18,19|22,23]" open[0,24|1,6] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="input" selfClosing name[1,6] content[24,24] startTag[0,24]
        attributes: Attribute[7,23] name="formmethod" value="GET" name[7,17] value[19,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input formmethod="GET" />
```

## prints {"mode":"minify"}: code

```
<input formmethod=get>
```

## prints {"mode":"copy"}: code

```
<input formmethod="GET">
```
