## tokenizes: tokens

```
warning[14,15]:missing-semicolon-after-character-reference error[14,14]:eof-in-tag attr[3,7|9,14|8,9]" open[0,14|1,2] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[14,15]:missing-semicolon-after-character-reference error[14,14]:eof-in-tag warning[14,14]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<a href="x&amp
```
