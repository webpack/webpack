## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] open[13,23|14,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
      childNodes: Element[13,23] name="template" name[14,22] content[23,23] startTag[13,23]
        content: DocumentFragment[0,0]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,23]:unexpected-start-tag-out-of-my-head warning[23,23]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<head><template></template></head>
```

## prints {"mode":"copy"}: code

```
<head></head><template>
```
