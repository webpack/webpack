## tokenizes: tokens

```
attr[6,11|12,14] open[0,15|1,5] close[15,22|17,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,22] name="html" name[1,5] content[15,15] startTag[0,15] endTag[15,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,14] name="class" value="ie" name[6,11] value[12,14]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html class="ie"></html>
```

## prints {"mode":"minify"}: code

```
<html class=ie></html>
```

## prints {"mode":"copy"}: code

```
<html class=ie></html>
```
