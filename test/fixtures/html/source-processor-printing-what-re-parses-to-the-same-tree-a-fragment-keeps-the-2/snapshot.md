## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,13|8,12] close[13,20|15,19] text[20,21] open[21,27|22,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,27] name="html" name[1,5] content[6,27] startTag[0,6]
    childNodes[0]: Element[7,13] name="head" name[8,12] content[13,13] startTag[7,13]
    childNodes[1]: Text[20,21] value="\n"
    childNodes[2]: Element[21,27] name="body" name[22,26] content[27,27] startTag[21,27]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head></head>
<body></body></html>
```

## prints {"mode":"minify"}: code

```
<head></head><body></body>
```

## prints {"mode":"copy"}: code

```
<html>
<head></head>
<body>
```
