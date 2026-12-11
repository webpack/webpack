## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,28|21,27] open[28,32|29,31] text[32,33] close[33,38|35,37] open[38,46|39,45] text[46,47] close[47,53|49,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,53] name="div" name[16,19] content[20,47] startTag[15,20] endTag[47,53]
        childNodes[0]: Element[20,38] name="option" name[21,27] content[28,38] startTag[20,28]
          childNodes: Element[28,38] name="dd" name[29,31] content[32,33] startTag[28,32] endTag[33,38]
            childNodes: Text[32,33] value="a"
        childNodes[1]: Element[38,47] name="option" name[39,45] content[46,47] startTag[38,46]
          childNodes: Text[46,47] value="b"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div><option><dd>a</dd></option><option>b</option></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div><option><dd>a</dd><option>b</div>
```

## prints {"mode":"copy"}: code

```
<!doctype html><div><option><dd>a</dd><option>b</div>
```
