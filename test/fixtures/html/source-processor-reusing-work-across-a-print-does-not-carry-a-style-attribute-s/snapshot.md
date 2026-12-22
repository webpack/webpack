## tokenizes: tokens

```
attr[3,8|10,21|9,10|21,22]" open[0,23|1,2] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="p" name[1,2] content[23,23] startTag[0,23]
        attributes: Attribute[3,22] name="style" value="width: 16px" name[3,8] value[10,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="width: 16px"></p>
```

## prints {"mode":"minify"}: code

```
<p style="width: 16px">
```

## prints {"mode":"copy"}: code

```
<p style="width: 16px">
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=width:16px>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"convertLengthUnits":true}}}: code

```
<p style=width:1pc>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin"}}: code

```
<p style=width:16px>
```
