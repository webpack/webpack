## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,19|19,20]/ open[21,26|22,24|24,25]/ open[26,32|27,30|30,31]/ open[32,39|33,37|37,38]/ open[39,44|40,43] open[44,48|45,46|46,47]/ close[48,54|50,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,54] name="div" name[16,19] content[21,54] startTag[15,21]
        childNodes[0]: Element[21,26] name="br" selfClosing name[22,24] content[26,26] startTag[21,26]
        childNodes[1]: Element[26,32] name="svg" svg selfClosing name[27,30] content[32,32] startTag[26,32]
        childNodes[2]: Element[32,39] name="math" mathml selfClosing name[33,37] content[39,39] startTag[32,39]
        childNodes[3]: Element[39,54] name="svg" svg name[40,43] content[44,48] startTag[39,44] endTag[48,54]
          childNodes: Element[44,48] name="g" svg selfClosing name[45,46] content[48,48] startTag[44,48]
```

## parses: errors

```
warning[15,21]:non-void-html-element-start-tag-with-trailing-solidus warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div /><br /><svg /><math /><svg><g /></svg></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div><br><svg/><math/><svg><g/></svg></div>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><div/><br/><svg/><math/><svg><g/></svg>
```
