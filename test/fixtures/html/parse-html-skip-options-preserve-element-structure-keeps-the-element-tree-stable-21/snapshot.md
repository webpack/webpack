## tokenizes: tokens

```
comment[0,23|4,20|0,4]<!-- end=23
```

## parses: tree

```
Document[0,23]
  childNodes[0]: Comment[0,23] value=" only a comment "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[23,23]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- only a comment -->
```

## parses {"options":{"skip":{"comments":true}}}: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}}}: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```
