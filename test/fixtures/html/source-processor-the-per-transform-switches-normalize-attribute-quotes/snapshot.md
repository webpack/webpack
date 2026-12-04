## tokenizes: tokens

```
attr[5,11|13,18|12,13|18,19]" open[0,20|1,4] text[20,21] close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="div" name[1,4] content[20,21] startTag[0,20] endTag[21,27]
        attributes: Attribute[5,19] name="data-x" value="plain" name[5,11] value[13,18]
        childNodes: Text[20,21] value="t"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div data-x=plain>t</div>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<div data-x="plain">t</div>
```
