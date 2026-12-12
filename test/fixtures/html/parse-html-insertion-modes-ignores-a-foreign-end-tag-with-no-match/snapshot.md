## tokenizes: tokens

```
close[0,7|2,6] text[7,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,8] value="X"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[0,7]:unexpected-end-tag-before-html
```

## prints {"mode":"beautify"}: code

```
X
```

## parses {"options":{"fragmentContext":"svg path"}}: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes: Text[7,8] value="X"
```

## parses {"options":{"fragmentContext":"svg path"}}: errors

```
warning[0,7]:unexpected-end-tag
```

## prints {"mode":"copy"}: code

```
</path>X
```
