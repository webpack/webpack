## tokenizes: tokens

```
comment[0,35|4,32|0,4]<!-- comment[35,51|39,48|35,39]<!-- open[51,54|52,53] text[54,59] close[59,63|61,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: Comment[0,35] value="[if IE]><p>kept</p><![endif]"
  childNodes[1]: Comment[35,51] value=" dropped "
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[51,63] name="p" name[52,53] content[54,59] startTag[51,54] endTag[59,63]
        childNodes: Text[54,59] value="after"
```

## parses: errors

```
warning[51,54]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--[if IE]><p>kept</p><![endif]--><!-- dropped --><p>after</p>
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><p>kept</p><![endif]--><p>after
```
