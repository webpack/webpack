## tokenizes: tokens

```
comment[0,20|4,17|0,4]<!-- text[20,22] open[22,40|23,26] text[40,58] close[58,64|60,63] text[64,65] end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Comment[0,20] value=" @noprettier "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[22,64] name="div" name[23,26] content[40,58] startTag[22,40] endTag[58,64]
        childNodes: Text[40,58] value="  ABC             "
      childNodes[1]: Text[64,65] value="\n"
```

## parses: errors

```
warning[22,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- @noprettier --><div
            >  ABC             </div>

```

## prints {"mode":"minify"}: code

```
<div>  ABC             </div>

```

## prints {"mode":"copy"}: code

```
<!-- @noprettier -->

<div
            >  ABC             </div>

```
