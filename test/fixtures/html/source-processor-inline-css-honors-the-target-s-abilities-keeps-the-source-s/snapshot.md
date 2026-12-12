## tokenizes: tokens

```
attr[3,8|10,41|9,10|41,42]' open[0,43|1,2] text[43,44] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="p" name[1,2] content[43,44] startTag[0,43]
        attributes: Attribute[3,42] name="style" value="background: hwb(194 0% 0%)" name[3,8] value[10,41]
        childNodes: Text[43,44] value="x"
```

## parses: errors

```
warning[0,43]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style='background&#x3a; hwb(194 0% 0%)'>x</p>
```

## prints {"mode":"minify"}: code

```
<p style="background: hwb(194 0% 0%)">x
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false},"renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 100"]}}}}: code

```
<p style='background:#00c3ff;background:hwb(194 0% 0%)'>x
```

## prints {"mode":"copy"}: code

```
<p style='background&#x3a; hwb(194 0% 0%)'>x
```
