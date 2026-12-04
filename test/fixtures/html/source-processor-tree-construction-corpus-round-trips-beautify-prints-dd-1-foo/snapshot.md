## tokenizes: tokens

```
open[0,4|1,3] text[4,5] close[5,11|7,10] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="dd" name[1,3] content[4,11] startTag[0,4]
        childNodes: Text[4,5] value="1"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[5,11]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<dd>1
```

## prints {"mode":"beautify"}: code

```
<dd>1</dd>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="dd" name[1,3] content[4,11] startTag[0,4]
        childNodes: Text[4,5] value="1"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[5,11]:unexpected-end-tag
```
