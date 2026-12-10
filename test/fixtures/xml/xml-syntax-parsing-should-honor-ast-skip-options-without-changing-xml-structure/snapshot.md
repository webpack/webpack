## tokenizes: tokens

```
open[0,6|1,5] text[6,10] comment[10,26|14,23|10,14]<!-- open[26,34|27,32|32,33]/ close[34,41|36,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,41] name="root" name[1,5] content[6,34] startTag[0,6] endTag[34,41]
    childNodes[0]: Text[6,10] value="text"
    childNodes[1]: Comment[10,26] value=" comment "
    childNodes[2]: Element[26,34] name="child" selfClosing name[27,32] content[34,34] startTag[26,34]
```

## prints {"mode":"beautify"}: code

```
<root>text<!-- comment --><child/></root>
```

## prints {"mode":"minify"}: code

```
<root>text<child/></root>
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,41]
  childNodes: Element[0,41] name="root" name[1,5] content[6,34] startTag[0,6] endTag[34,41]
    childNodes: Element[26,34] name="child" selfClosing name[27,32] content[34,34] startTag[26,34]
```
