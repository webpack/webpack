## tokenizes: tokens

```
attr[5,8|10,32|9,10|32,33]" open[0,34|1,4] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="img" selfClosing name[1,4] content[34,34] startTag[0,34]
        attributes: Attribute[5,33] name="alt" value="it's \"x\"" name[5,8] value[10,32]
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt='it&#39;s "x"' />
```

## prints {"mode":"minify"}: code

```
<img alt='it&#39;s "x"'>
```

## prints {"mode":"copy"}: code

```
<img alt="it&#39;s &quot;x&quot;">
```
