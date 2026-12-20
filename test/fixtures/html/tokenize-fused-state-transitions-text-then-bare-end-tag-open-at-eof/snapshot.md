## tokenizes: tokens

```
warning[3,3]:eof-before-tag-name text[0,3] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,3] value="a</"
```

## parses: errors

```
warning[3,3]:eof-before-tag-name warning[0,3]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&lt;/
```

## prints {"mode":"copy"}: code

```
a</
```
