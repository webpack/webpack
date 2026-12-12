## tokenizes: tokens

```
comment[0,18|4,15|0,4]<!-- text[18,20] open[20,38|21,24] text[38,56] close[56,62|58,61] text[62,63] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: Comment[0,18] value=" @noformat "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[20,62] name="div" name[21,24] content[38,56] startTag[20,38] endTag[56,62]
        childNodes: Text[38,56] value="  ABC             "
      childNodes[1]: Text[62,63] value="\n"
```

## parses: errors

```
warning[20,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- @noformat --><div
            >  ABC             </div>

```

## prints {"mode":"minify"}: code

```
<div>  ABC             </div>

```

## prints {"mode":"copy"}: code

```
<!-- @noformat -->

<div
            >  ABC             </div>

```
