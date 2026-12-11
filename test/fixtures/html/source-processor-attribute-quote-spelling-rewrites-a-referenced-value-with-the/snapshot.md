## tokenizes: tokens

```
attr[3,7|9,23|8,9|23,24]" open[0,25|1,2] text[25,26] close[26,30|28,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="a" name[1,2] content[25,26] startTag[0,25] endTag[26,30]
        attributes: Attribute[3,24] name="href" value=" /a " name[3,7] value[9,23]
        childNodes: Text[25,26] value="y"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="&#x20;/a&#x20;">y</a>
```

## prints {"mode":"minify"}: code

```
<a href=/a>y</a>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<a href="/a">y</a>
```
