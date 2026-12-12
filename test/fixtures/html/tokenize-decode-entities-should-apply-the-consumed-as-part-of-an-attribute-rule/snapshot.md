## tokenizes: tokens

```
warning[4,5]:missing-semicolon-after-character-reference text[0,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,8] value="&=foo"
```

## parses: errors

```
warning[4,5]:missing-semicolon-after-character-reference warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;=foo
```

## prints {"mode":"minify"}: code

```
&=foo
```

## prints {"mode":"copy"}: code

```
&amp=foo
```
