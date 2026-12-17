## tokenizes: tokens

```
attr[7,17|19,23|18,19|23,24]" open[0,25|1,6] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="input" selfClosing name[1,6] content[25,25] startTag[0,25]
        attributes: Attribute[7,24] name="formmethod" value="POST" name[7,17] value[19,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input formmethod="POST" />
```

## prints {"mode":"minify"}: code

```
<input formmethod=post>
```

## prints {"mode":"copy"}: code

```
<input formmethod="POST">
```
