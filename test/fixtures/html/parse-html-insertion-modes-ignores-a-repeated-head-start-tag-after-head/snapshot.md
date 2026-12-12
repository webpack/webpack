## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] close[12,19|14,18] open[19,29|20,28] close[29,40|31,39] open[40,46|41,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,46] name="html" name[1,5] content[6,46] startTag[0,6]
    childNodes[0]: Element[6,12] name="head" name[7,11] content[12,12] startTag[6,12]
      childNodes: Element[19,40] name="template" name[20,28] content[29,29] startTag[19,29] endTag[29,40]
        content: DocumentFragment[0,0]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,29]:unexpected-start-tag-out-of-my-head warning[40,46]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><template></template></head></html>
```

## prints {"mode":"minify"}: code

```
<head><template></template></head>
```

## prints {"mode":"copy"}: code

```
<html><head></head><template></template><head>
```
