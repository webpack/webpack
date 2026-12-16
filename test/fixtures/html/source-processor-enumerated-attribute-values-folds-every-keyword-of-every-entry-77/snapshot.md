## tokenizes: tokens

```
attr[5,19|21,32|20,21|32,33]" open[0,34|1,4] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="img" selfClosing name[1,4] content[34,34] startTag[0,34]
        attributes: Attribute[5,33] name="referrerpolicy" value="NO-REFERRER" name[5,19] value[21,32]
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="NO-REFERRER" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=no-referrer>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="NO-REFERRER">
```
