## tokenizes: tokens

```
open[0,8|1,7] close[8,17|10,16] open[17,25|18,24] close[25,34|27,33] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="button" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
      childNodes[1]: Element[17,34] name="button" name[18,24] content[25,25] startTag[17,25] endTag[25,34]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<button></button><button></button>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="button" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
      childNodes[1]: Element[17,34] name="button" name[18,24] content[25,25] startTag[17,25] endTag[25,34]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```
