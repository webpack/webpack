## tokenizes: tokens

```
attr[5,8|10,35|9,10|35,36]" open[0,37|1,4] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="img" selfClosing name[1,4] content[37,37] startTag[0,37]
        attributes: Attribute[5,36] name="alt" value="line\nbr \"q\"" name[5,8] value[10,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt='line&#10;br "q"' />
```

## prints {"mode":"minify"}: code

```
<img alt='line
br "q"'>
```

## prints {"mode":"copy"}: code

```
<img alt="line&#10;br &quot;q&quot;">
```
