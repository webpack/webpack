## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,18|8,17] text[18,19] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,19] name="body" name[1,5] content[6,19] startTag[0,6]
      childNodes[0]: Text[6,7] value=" "
      childNodes[1]: Element[7,19] name="plaintext" name[8,17] content[18,19] startTag[7,18]
        childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<body> <plaintext>x
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,19] name="body" name[1,5] content[6,19] startTag[0,6]
      childNodes[0]: Text[6,7] value=" "
      childNodes[1]: Element[7,19] name="plaintext" name[8,17] content[18,19] startTag[7,18]
        childNodes: Text[18,19] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```
