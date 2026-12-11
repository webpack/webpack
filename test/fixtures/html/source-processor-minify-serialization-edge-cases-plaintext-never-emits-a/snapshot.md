## tokenizes: tokens

```
open[0,11|1,10] text[11,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="plaintext" name[1,10] content[11,14] startTag[0,11]
        childNodes: Text[11,14] value="foo"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[14,14]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<plaintext>foo
```
