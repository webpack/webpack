## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,28|21,27] open[28,32|29,31] text[32,33] close[33,38|35,37] close[38,47|40,46] open[47,55|48,54] text[55,56] close[56,65|58,64] close[65,71|67,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,71] name="div" name[16,19] content[20,65] startTag[15,20] endTag[65,71]
        childNodes[0]: Element[20,47] name="option" name[21,27] content[28,38] startTag[20,28] endTag[38,47]
          childNodes: Element[28,38] name="dd" name[29,31] content[32,33] startTag[28,32] endTag[33,38]
            childNodes: Text[32,33] value="a"
        childNodes[1]: Element[47,65] name="option" name[48,54] content[55,56] startTag[47,55] endTag[56,65]
          childNodes: Text[55,56] value="b"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div><option><dd>a</dd></option><option>b</option></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div><option><dd>a</dd><option>b</div>
```
