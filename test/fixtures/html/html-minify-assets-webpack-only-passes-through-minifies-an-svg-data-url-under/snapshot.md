## tokenizes: tokens

```
attr[5,8|10,40|9,10|40,41]" open[0,42|1,4] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="img" selfClosing name[1,4] content[42,42] startTag[0,42]
        attributes: Attribute[5,41] name="src" value="data:image/svg+xml,<svg></svg>" name[5,8] value[10,40]
```

## parses: errors

```
warning[0,42]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="data:image/svg+xml,<svg></svg>" />
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":true}}}: code

```
<img src="data:image/svg+xml,<svg/>">
```

## prints {"mode":"minify"}: code

```
<img src="data:image/svg+xml,<svg></svg>">
```

## prints {"mode":"copy"}: code

```
<img src="data:image/svg+xml,<svg></svg>">
```
