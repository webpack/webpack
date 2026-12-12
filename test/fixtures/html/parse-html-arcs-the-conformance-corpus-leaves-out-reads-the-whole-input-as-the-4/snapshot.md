## tokenizes: tokens

```
error[7,7]:eof-in-tag close[0,7|2,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[7,7]:eof-in-tag warning[7,7]:expected-doctype-but-got-eof
```

## parses {"options":{"fragmentContext":"title"}}: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,7] value="</title"
```

## parses {"options":{"fragmentContext":"title"}}: errors

```
warning[7,7]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
</title
```
