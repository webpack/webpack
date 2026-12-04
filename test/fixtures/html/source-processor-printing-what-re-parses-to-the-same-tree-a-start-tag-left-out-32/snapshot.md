## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,17] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,28] name="body" name[1,5] content[6,28] startTag[0,6]
      childNodes: Element[6,28] name="template" name[7,15] content[16,17] startTag[6,16] endTag[17,28]
        content: DocumentFragment[0,0]
          childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><template>x</template></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,28] name="body" name[1,5] content[6,28] startTag[0,6]
      childNodes: Element[6,28] name="template" name[7,15] content[16,17] startTag[6,16] endTag[17,28]
        content: DocumentFragment[0,0]
          childNodes: Text[16,17] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
