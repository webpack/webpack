## tokenizes: tokens

```
attr[6,10|11,13] open[0,14|1,5] open[14,20|15,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,21] name="html" name[1,5] content[14,21] startTag[0,14]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[14,21] name="body" name[15,19] content[20,21] startTag[14,20]
      childNodes: Text[20,21] value="x"
    attributes: Attribute[6,13] name="lang" value="en" name[6,10] value[11,13]
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html lang="en"><body>x</body></html>
```

## prints {"mode":"copy"}: code

```
<html lang=en><body>x
```

## prints {"mode":"minify"}: code

```
<html lang=en><body>x</body></html>
```
