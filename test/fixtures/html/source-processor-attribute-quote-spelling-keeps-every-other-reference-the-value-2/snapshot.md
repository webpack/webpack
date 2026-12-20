## tokenizes: tokens

```
attr[5,8|10,34|9,10|34,35]" open[0,36|1,4] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="img" selfClosing name[1,4] content[36,36] startTag[0,36]
        attributes: Attribute[5,35] name="alt" value="nb sp \"q\"" name[5,8] value[10,34]
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt='nb&nbsp;sp "q"' />
```

## prints {"mode":"minify"}: code

```
<img alt='nb sp "q"'>
```

## prints {"mode":"copy"}: code

```
<img alt="nb&nbsp;sp &quot;q&quot;">
```
