## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] open[8,19|9,18] text[19,20] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="ul" name[1,3] content[4,20] startTag[0,4]
        childNodes: Element[4,20] name="li" name[5,7] content[8,20] startTag[4,8]
          childNodes: Element[8,20] name="plaintext" name[9,18] content[19,20] startTag[8,19]
            childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<ul><li><plaintext>x
```

## prints {"mode":"beautify"}: code

```
<ul><li><plaintext>x
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<ul><li><plaintext>x
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="ul" name[1,3] content[4,20] startTag[0,4]
        childNodes: Element[4,20] name="li" name[5,7] content[8,20] startTag[4,8]
          childNodes: Element[8,20] name="plaintext" name[9,18] content[19,20] startTag[8,19]
            childNodes: Text[19,20] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```
