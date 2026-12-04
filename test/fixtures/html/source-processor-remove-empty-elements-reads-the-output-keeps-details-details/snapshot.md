## tokenizes: tokens

```
open[0,9|1,8] close[9,19|11,18] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="details" name[1,8] content[9,9] startTag[0,9] endTag[9,19]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<details></details>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<details></details>
```
