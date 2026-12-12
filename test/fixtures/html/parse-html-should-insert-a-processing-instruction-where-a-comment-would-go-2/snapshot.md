## tokenizes: tokens

```
open[0,6|1,5] comment[6,13|7,12|6,7]< open[13,19|14,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,19] name="body" name[1,5] content[6,19] startTag[0,6]
      childNodes[0]: ProcessingInstruction[6,13] name="t" value="1"
      childNodes[1]: Element[13,19] name="span" name[14,18] content[19,19] startTag[13,19]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><?t 1?><span></span></body>
```

## prints {"mode":"copy"}: code

```
<body><?t 1?><span>
```
