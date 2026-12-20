## tokenizes: tokens

```
attr[5,8|10,42|9,10|42,43]" open[0,44|1,4] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="img" selfClosing name[1,4] content[44,44] startTag[0,44]
        attributes: Attribute[5,43] name="alt" value="&quot; literal \"q\"" name[5,8] value[10,42]
```

## parses: errors

```
warning[0,44]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt='&amp;quot; literal "q"' />
```

## prints {"mode":"minify"}: code

```
<img alt='&amp;quot; literal "q"'>
```

## prints {"mode":"copy"}: code

```
<img alt="&amp;quot; literal &quot;q&quot;">
```
