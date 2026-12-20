## tokenizes: tokens

```
open[0,6|1,5] text[6,7] close[7,14|9,13] open[14,20|15,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,7] name="head" name[1,5] content[6,7] startTag[0,6]
      childNodes: Text[6,7] value=" "
    childNodes[1]: Element[14,21] name="body" name[15,19] content[20,21] startTag[14,20]
      childNodes: Text[20,21] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<head> </head><body>x</body>
```

## prints {"mode":"minify"}: code

```
<head></head><body>x</body>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<body>x</body>
```

## prints {"mode":"copy"}: code

```
<head> </head><body>x
```
