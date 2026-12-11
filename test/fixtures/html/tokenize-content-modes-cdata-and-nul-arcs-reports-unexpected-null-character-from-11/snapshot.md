## tokenizes: tokens

```
open[0,11|1,10] warning[11,12]:unexpected-null-character text[11,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="plaintext" name[1,10] content[11,13] startTag[0,11]
        childNodes: Text[11,13] value="�x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[11,12]:unexpected-null-character warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<plaintext>�x
```

## prints {"mode":"copy"}: code

```
"<plaintext>\u0000x"
```
