## tokenizes: tokens

```
text[0,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,23] value="direct textarea content"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
direct textarea content
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,23] value="direct textarea content"
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[23,23]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,23] value=\"direct textarea content\""]}
```
