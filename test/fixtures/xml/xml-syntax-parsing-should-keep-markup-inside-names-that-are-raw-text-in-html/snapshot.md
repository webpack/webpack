## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] open[14,27|15,25|25,26]/ close[27,36|29,35] open[36,43|37,42] open[43,50|44,48|48,49]/ close[50,58|52,57] close[58,65|60,64] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,65] name="root" name[1,5] content[6,58] startTag[0,6] endTag[58,65]
    childNodes[0]: Element[6,36] name="script" name[7,13] content[14,27] startTag[6,14] endTag[27,36]
      childNodes: Element[14,27] name="dependency" selfClosing name[15,25] content[27,27] startTag[14,27]
    childNodes[1]: Element[36,58] name="style" name[37,42] content[43,50] startTag[36,43] endTag[50,58]
      childNodes: Element[43,50] name="rule" selfClosing name[44,48] content[50,50] startTag[43,50]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root><script><dependency/></script><style><rule/></style></root>
```
