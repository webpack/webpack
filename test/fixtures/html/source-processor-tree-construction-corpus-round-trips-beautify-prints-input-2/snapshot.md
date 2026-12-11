## tokenizes: tokens

```
open[0,8|1,7] close[8,17|10,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="option" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<option></option>
```

## prints {"mode":"minify"}: code

```
<option>
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,17] name="option" name[1,7] content[8,8] startTag[0,8] endTag[8,17]
```
