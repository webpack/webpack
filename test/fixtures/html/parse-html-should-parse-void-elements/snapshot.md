## tokenizes: tokens

```
attr[5,8|10,18|9,10|18,19]" open[0,20|1,4] open[20,24|21,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,20] name="img" selfClosing name[1,4] content[20,20] startTag[0,20]
        attributes: Attribute[5,19] name="src" value="test.png" name[5,8] value[10,18]
      childNodes[1]: Element[20,24] name="br" selfClosing name[21,23] content[24,24] startTag[20,24]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="test.png" /><br />
```

## prints {"mode":"minify"}: code

```
<img src=test.png><br>
```

## prints {"mode":"copy"}: code

```
<img src="test.png"><br>
```
