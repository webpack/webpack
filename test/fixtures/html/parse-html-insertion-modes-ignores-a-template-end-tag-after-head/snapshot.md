## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] close[13,24|15,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,24]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<head></head>
```

## prints {"mode":"copy"}: code

```
<head></head></template>
```
