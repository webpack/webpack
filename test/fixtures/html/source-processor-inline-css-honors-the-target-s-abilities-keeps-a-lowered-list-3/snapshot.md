## tokenizes: tokens

```
attr[3,8|10,50|9,10|50,51]" open[0,52|1,2] text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,53] name="p" name[1,2] content[52,53] startTag[0,52]
        attributes: Attribute[3,51] name="style" value="content:'\\''; background: hwb(194 0% 0%)" name[3,8] value[10,50]
        childNodes: Text[52,53] value="x"
```

## parses: errors

```
warning[0,52]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="content:'\''; background: hwb(194 0% 0%)">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="content:'\''; background: hwb(194 0% 0%)">x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 100"]}}}}: code

```
<p style="content:'\'';background:#00c3ff;background:hwb(194 0% 0%)">x
```

## prints {"mode":"copy"}: code

```
<p style="content:'\''; background: hwb(194 0% 0%)">x
```
