## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] comment[16,36|20,33|16,20]<!-- open[36,46|37,45] text[46,47] close[47,58|49,57] close[58,69|60,68] open[69,72|70,71] text[72,73] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,73] name="body" name[1,5] content[6,73] startTag[0,6]
      childNodes[0]: Element[6,69] name="noscript" name[7,15] content[16,58] startTag[6,16] endTag[58,69]
        childNodes[0]: Comment[16,36] value=" </noscript> "
        childNodes[1]: Element[36,58] name="noscript" name[37,45] content[46,47] startTag[36,46] endTag[47,58]
          childNodes: Text[46,47] value="a"
      childNodes[1]: Element[69,73] name="p" name[70,71] content[72,73] startTag[69,72]
        childNodes: Text[72,73] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><!-- </noscript> --><noscript>a</noscript></noscript><p>y
```
