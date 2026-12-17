## tokenizes: tokens

```
attr[7,17|19,29|18,19|29,30]" open[0,31|1,6] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="input" selfClosing name[1,6] content[31,31] startTag[0,31]
        attributes: Attribute[7,30] name="formmethod" value="ZzCustomZz" name[7,17] value[19,29]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input formmethod="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<input formmethod=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<input formmethod="ZzCustomZz">
```
