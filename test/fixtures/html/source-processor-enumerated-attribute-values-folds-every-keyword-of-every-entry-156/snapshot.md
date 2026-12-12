## tokenizes: tokens

```
attr[6,18|20,22|19,20|22,23]" open[0,24|1,5] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="form" name[1,5] content[24,24] startTag[0,24]
        attributes: Attribute[6,23] name="autocomplete" value="ON" name[6,18] value[20,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form autocomplete="ON"></form>
```

## prints {"mode":"minify"}: code

```
<form autocomplete=on></form>
```

## prints {"mode":"copy"}: code

```
<form autocomplete="ON">
```
