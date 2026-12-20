## tokenizes: tokens

```
text[0,3] comment[3,25|7,22|3,7]<!-- text[25,30] open[30,36|31,35] close[36,43|38,42] comment[43,65|47,62|43,47]<!-- open[65,71|66,70] close[71,78|73,77] text[78,79] end=79
```

## parses: tree

```
Document[0,79]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,3] value="123"
      childNodes[1]: Comment[3,25] value="prettier-ignore"
      childNodes[2]: Text[25,30] value="456\n\n"
      childNodes[3]: Element[30,43] name="span" name[31,35] content[36,36] startTag[30,36] endTag[36,43]
      childNodes[4]: Comment[43,65] value="prettier-ignore"
      childNodes[5]: Element[65,78] name="span" name[66,70] content[71,71] startTag[65,71] endTag[71,78]
      childNodes[6]: Text[78,79] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
123<!--prettier-ignore-->456

<span></span><!--prettier-ignore--><span></span>

```

## prints {"mode":"minify"}: code

```
123456

<span></span><span></span>

```
