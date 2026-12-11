## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,30|21,29] text[30,31] close[31,42|33,41] open[42,52|43,51] text[52,53] close[53,59|55,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,59] name="div" name[16,19] content[20,53] startTag[15,20] endTag[53,59]
        childNodes[0]: Element[20,42] name="optgroup" name[21,29] content[30,31] startTag[20,30] endTag[31,42]
          childNodes: Text[30,31] value="a"
        childNodes[1]: Element[42,53] name="optgroup" name[43,51] content[52,53] startTag[42,52]
          childNodes: Text[52,53] value="b"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div><optgroup>a</optgroup><optgroup>b</optgroup></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div><optgroup>a</optgroup><optgroup>b</div>
```

## prints {"mode":"copy"}: code

```
<!doctype html><div><optgroup>a</optgroup><optgroup>b</div>
```
