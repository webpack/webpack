## tokenizes: tokens

```
attr[5,19|21,34|20,21|34,35]" open[0,36|1,4] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="img" selfClosing name[1,4] content[36,36] startTag[0,36]
        attributes: Attribute[5,35] name="referrerpolicy" value="STRICT-ORIGIN" name[5,19] value[21,34]
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img referrerpolicy="STRICT-ORIGIN" />
```

## prints {"mode":"minify"}: code

```
<img referrerpolicy=strict-origin>
```

## prints {"mode":"copy"}: code

```
<img referrerpolicy="STRICT-ORIGIN">
```
