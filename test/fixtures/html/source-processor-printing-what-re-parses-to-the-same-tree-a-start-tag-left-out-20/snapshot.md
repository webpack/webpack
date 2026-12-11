## tokenizes: tokens

```
open[0,6|1,5] comment[6,14|10,11|6,10]<!-- open[14,20|15,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,20] name="html" name[1,5] content[6,20] startTag[0,6]
    childNodes[0]: Comment[6,14] value="x"
    childNodes[1]: Element[14,20] name="head" name[15,19] content[20,20] startTag[14,20]
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><!--x--><head></head></html>
```

## prints {"mode":"minify"}: code

```
<head></head>
```

## prints {"mode":"copy"}: code

```
<html><!--x--><head>
```
