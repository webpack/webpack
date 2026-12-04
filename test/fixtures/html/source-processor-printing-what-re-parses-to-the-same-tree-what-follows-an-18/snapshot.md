## tokenizes: tokens

```
open[0,5|1,4] open[5,16|6,15] text[16,30] end=30
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="svg" svg name[1,4] content[5,30] startTag[0,5]
        childNodes[0]: Element[5,29] name="plaintext" svg name[6,15] content[16,17] startTag[5,16] endTag[17,29]
          childNodes: Text[16,17] value="a"
        childNodes[1]: Text[29,30] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[30,30]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<svg><plaintext>a</plaintext>b</svg>
```

## prints {"mode":"beautify"}: code

```
<svg><plaintext>a</plaintext>b</svg>
```
