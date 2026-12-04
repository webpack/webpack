## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,18|13,17] open[18,21|19,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,6] name="link" selfClosing name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Element[6,21] name="body" name[7,11] content[12,21] startTag[6,12]
      childNodes[0]: Element[12,18] name="base" selfClosing name[13,17] content[18,18] startTag[12,18]
      childNodes[1]: Element[18,21] name="p" name[19,20] content[21,21] startTag[18,21]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<link><body><base><p></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,6] name="link" selfClosing name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Element[6,21] name="body" name[7,11] content[12,21] startTag[6,12]
      childNodes[0]: Element[12,18] name="base" selfClosing name[13,17] content[18,18] startTag[12,18]
      childNodes[1]: Element[18,21] name="p" name[19,20] content[21,21] startTag[18,21]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
