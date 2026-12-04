## tokenizes: tokens

```
open[0,11|1,10] text[11,12] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="plaintext" name[1,10] content[11,12] startTag[0,11]
        childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<plaintext>x
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="plaintext" name[1,10] content[11,12] startTag[0,11]
        childNodes: Text[11,12] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```
