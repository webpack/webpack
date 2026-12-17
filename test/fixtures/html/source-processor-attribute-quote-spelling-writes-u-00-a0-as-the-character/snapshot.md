## tokenizes: tokens

```
attr[5,8|10,15|9,10|15,16]" open[0,17|1,4] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="img" selfClosing name[1,4] content[17,17] startTag[0,17]
        attributes: Attribute[5,16] name="alt" value="nb sp" name[5,8] value[10,15]
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt="nb sp" />
```

## prints {"mode":"minify"}: code

```
<img alt=nb sp>
```

## prints {"mode":"copy"}: code

```
<img alt="nb sp">
```
