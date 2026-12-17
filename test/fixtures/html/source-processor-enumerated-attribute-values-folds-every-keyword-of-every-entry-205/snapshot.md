## tokenizes: tokens

```
attr[7,18|20,53|19,20|53,54]" open[0,55|1,6] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,55] name="input" selfClosing name[1,6] content[55,55] startTag[0,55]
        attributes: Attribute[7,54] name="formenctype" value="application/x-www-form-urlencoded" name[7,18] value[20,53]
```

## parses: errors

```
warning[0,55]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input formenctype="application/x-www-form-urlencoded" />
```

## prints {"mode":"minify"}: code

```
<input formenctype=application/x-www-form-urlencoded>
```

## prints {"mode":"copy"}: code

```
<input formenctype="application/x-www-form-urlencoded">
```
