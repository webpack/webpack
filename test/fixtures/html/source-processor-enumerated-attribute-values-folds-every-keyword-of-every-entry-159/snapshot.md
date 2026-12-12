## tokenizes: tokens

```
attr[6,18|20,23|19,20|23,24]" open[0,25|1,5] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="form" name[1,5] content[25,25] startTag[0,25]
        attributes: Attribute[6,24] name="autocomplete" value="off" name[6,18] value[20,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form autocomplete="off"></form>
```

## prints {"mode":"minify"}: code

```
<form autocomplete=off></form>
```

## prints {"mode":"copy"}: code

```
<form autocomplete="off">
```
