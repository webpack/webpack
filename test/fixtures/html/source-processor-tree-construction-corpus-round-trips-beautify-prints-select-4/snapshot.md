## tokenizes: tokens

```
open[0,8|1,7] close[8,17|10,16] open[17,24|18,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="select" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
      childNodes[1]: Element[17,24] name="input" selfClosing name[18,23] content[24,24] startTag[17,24]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<select></select><input>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="select" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
      childNodes[1]: Element[17,24] name="input" selfClosing name[18,23] content[24,24] startTag[17,24]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```
