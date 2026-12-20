## tokenizes: tokens

```
attr[3,8|10,36|9,10|36,37]" open[0,38|1,2] text[38,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="p" name[1,2] content[38,39] startTag[0,38]
        attributes: Attribute[3,37] name="style" value="background: hwb(194 0% 0%)" name[3,8] value[10,36]
        childNodes: Text[38,39] value="x"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="background: hwb(194 0% 0%)">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="background: hwb(194 0% 0%)">x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 100"]}}}}: code

```
<p style="background:#00c3ff;background:hwb(194 0% 0%)">x
```

## prints {"mode":"copy"}: code

```
<p style="background: hwb(194 0% 0%)">x
```
