## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,14|8,13] comment[14,20|15,19|14,15]< open[20,23|21,22] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[5,6] value="\n"
      childNodes[1]: ProcessingInstruction[14,20] name="pi"
      childNodes[2]: Element[20,23] name="p" name[21,22] content[23,23] startTag[20,23]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[0,5]:unexpected-start-tag-ignored warning[6,14]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<body>
<?pi?><p></body>
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<body><?pi?><p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[5,6] value="\n"
      childNodes[1]: ProcessingInstruction[14,20] name="pi"
      childNodes[2]: Element[20,23] name="p" name[21,22] content[23,23] startTag[20,23]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[0,5]:unexpected-start-tag-ignored warning[6,14]:unexpected-end-tag
```
