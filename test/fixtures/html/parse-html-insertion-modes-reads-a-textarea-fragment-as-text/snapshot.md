## tokenizes: tokens

```
text[0,23] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,23] value="direct textarea content"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
direct textarea content
```

## parses {"options":{"fragmentContext":"textarea"}}: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,23] value="direct textarea content"
```

## parses {"options":{"fragmentContext":"textarea"}}: errors

```
warning[23,23]:expected-named-closing-tag-but-got-eof
```
