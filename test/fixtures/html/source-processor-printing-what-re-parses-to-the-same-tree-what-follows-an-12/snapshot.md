## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] open[11,22|12,21] text[22,27] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="p" name[1,2] content[3,23] startTag[0,3] endTag[23,27]
        childNodes: Element[3,27] name="button" name[4,10] content[11,27] startTag[3,11]
          childNodes: Element[11,27] name="plaintext" name[12,21] content[22,27] startTag[11,22]
            childNodes: Text[22,27] value="a</p>"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><button><plaintext>a</p>
```

## prints {"mode":"beautify"}: code

```
<p><button><plaintext>a</p>
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<p><button><plaintext>a</p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="p" name[1,2] content[3,23] startTag[0,3] endTag[23,27]
        childNodes: Element[3,27] name="button" name[4,10] content[11,27] startTag[3,11]
          childNodes: Element[11,27] name="plaintext" name[12,21] content[22,27] startTag[11,22]
            childNodes: Text[22,27] value="a</p>"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```
