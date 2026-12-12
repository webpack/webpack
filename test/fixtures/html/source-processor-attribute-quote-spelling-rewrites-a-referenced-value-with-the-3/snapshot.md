## tokenizes: tokens

```
attr[3,7|9,35|8,9|35,36]" open[0,37|1,2] text[37,38] close[38,42|40,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="a" name[1,2] content[37,38] startTag[0,37] endTag[38,42]
        attributes: Attribute[3,36] name="href" value=" /a?x=1&y=2 " name[3,7] value[9,35]
        childNodes: Text[37,38] value="y"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="&#x20;/a?x=1&amp;y=2&#x20;">y</a>
```

## prints {"mode":"minify"}: code

```
<a href="/a?x=1&y=2">y</a>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<a href="/a?x=1&y=2">y</a>
```
