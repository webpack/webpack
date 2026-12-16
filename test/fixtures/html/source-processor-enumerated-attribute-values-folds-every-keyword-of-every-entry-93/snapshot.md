## tokenizes: tokens

```
attr[5,19|21,31|20,21|31,32]" open[0,33|1,4] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="img" selfClosing name[1,4] content[33,33] startTag[0,33]
        attributes: Attribute[5,32] name="referrerpolicy" value="ZzCustomZz" name[5,19] value[21,31]
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="ZzCustomZz">
```
