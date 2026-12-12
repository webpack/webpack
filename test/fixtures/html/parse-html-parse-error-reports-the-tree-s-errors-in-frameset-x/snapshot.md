## tokenizes: tokens

```
close[0,11|2,10] text[11,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-end-tag warning[0,11]:unexpected-end-tag-before-html
```

## prints {"mode":"beautify"}: code

```
x
```

## parses {"options":{"fragmentContext":"frameset"}}: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
```

## parses {"options":{"fragmentContext":"frameset"}}: errors

```
warning[0,11]:unexpected-frameset-in-frameset-innerhtml warning[11,12]:unexpected-char-in-frameset
```

## prints {"mode":"copy"}: code

```
</frameset>x
```
