## tokenizes: tokens

```
attr[6,17|19,34|18,19|34,35]" open[0,36|1,5] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,36] name="link" selfClosing name[1,5] content[36,36] startTag[0,36]
        attributes: Attribute[6,35] name="crossorigin" value="use-credentials" name[6,17] value[19,34]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link crossorigin="use-credentials" />
```

## prints {"mode":"minify"}: code

```
<link crossorigin=use-credentials>
```

## prints {"mode":"copy"}: code

```
<link crossorigin="use-credentials">
```
