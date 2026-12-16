## tokenizes: tokens

```
attr[7,11|13,37|12,13|37,38]" open[0,39|1,6] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="input" selfClosing name[1,6] content[39,39] startTag[0,39]
        attributes: Attribute[7,38] name="type" value="TEXT" name[7,11] value[13,37]
```

## parses: errors

```
warning[0,39]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="&#x54;&#x45;&#x58;&#x54;" />
```

## prints {"mode":"minify"}: code

```
<input type=text>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<input type="text">
```

## prints {"mode":"copy"}: code

```
<input type="&#x54;&#x45;&#x58;&#x54;">
```
