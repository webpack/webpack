## tokenizes: tokens

```
attr[5,8|10,18|9,10|18,19]" attr[20,23|25,46|24,25|46,47]' open[0,48|1,4] text[48,49] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,48] name="img" selfClosing name[1,4] content[48,48] startTag[0,48]
        attributes[0]: Attribute[5,19] name="src" value="test.png" name[5,8] value[10,18]
        attributes[1]: Attribute[20,47] name="alt" value="John \"ShotGun\" Nelson" name[20,23] value[25,46]
      childNodes[1]: Text[48,49] value="\n"
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="test.png" alt='John "ShotGun" Nelson' />

```

## prints {"mode":"minify"}: code

```
<img src=test.png alt='John "ShotGun" Nelson'>

```

## prints {"mode":"copy"}: code

```
<img src="test.png" alt='John "ShotGun" Nelson'>

```
