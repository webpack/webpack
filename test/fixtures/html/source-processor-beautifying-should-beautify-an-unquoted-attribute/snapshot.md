## tokenizes: tokens

```
attr[5,8|9,14] attr[15,18|19,21] open[0,22|1,4] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="img" selfClosing name[1,4] content[22,22] startTag[0,22]
        attributes[0]: Attribute[5,14] name="src" value="a.png" name[5,8] value[9,14]
        attributes[1]: Attribute[15,21] name="alt" value="hi" name[15,18] value[19,21]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="a.png" alt="hi" />
```

## prints {"mode":"minify"}: code

```
<img src=a.png alt=hi>
```

## prints {"mode":"copy"}: code

```
<img src=a.png alt=hi>
```
