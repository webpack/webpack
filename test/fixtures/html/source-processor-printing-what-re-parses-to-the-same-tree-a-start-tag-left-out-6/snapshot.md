## tokenizes: tokens

```
close[0,7|2,6] text[7,8] open[8,18|9,17] text[18,19] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value=" "
      childNodes[1]: Element[8,19] name="template" name[9,17] content[18,19] startTag[8,18]
        content: DocumentFragment[0,0]
          childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[8,18]:unexpected-start-tag-after-body warning[19,19]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<body> <template>x</template></body>
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<body><template>x</template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value=" "
      childNodes[1]: Element[8,19] name="template" name[9,17] content[18,19] startTag[8,18]
        content: DocumentFragment[0,0]
          childNodes: Text[18,19] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[8,18]:unexpected-start-tag-after-body warning[19,19]:eof-in-template
```
