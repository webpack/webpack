## tokenizes: tokens

```
close[0,7|2,6] text[7,8] open[8,19|9,18] text[19,20] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value=" "
      childNodes[1]: Element[8,20] name="plaintext" name[9,18] content[19,20] startTag[8,19]
        childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[8,19]:expected-eof-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<body> <plaintext>x
```

## prints {"mode":"beautify"}: code

```
<body> <plaintext>x
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<plaintext>x
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value=" "
      childNodes[1]: Element[8,20] name="plaintext" name[9,18] content[19,20] startTag[8,19]
        childNodes: Text[19,20] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[8,19]:expected-eof-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```
