## tokenizes: tokens

```
open[0,7|1,6] close[7,15|9,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="video" name[1,6] content[7,7] startTag[0,7] endTag[7,15]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<video></video>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<video></video>
```
