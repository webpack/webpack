## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,29|30,35] open[16,36|17,21] text[36,37] open[37,44|38,43] text[44,69] close[69,77|71,76] text[77,78] attr[83,89|90,93] attr[94,100|102,114|101,102|114,115]' attr[116,122|124,138|123,124|138,139]" open[78,140|79,82] text[140,169] attr[176,180|181,185] attr[186,191|192,197] attr[198,206|-1,-1] open[169,207|170,175] text[207,208] close[208,214|210,213] text[214,215] open[215,218|216,217] text[218,239] open[239,243|240,242] text[243,259] end=259
```

## parses: tree

```
Document[0,259]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,36] name="meta" selfClosing name[17,21] content[36,36] startTag[16,36]
        attributes: Attribute[22,35] name="charset" value="utf-8" name[22,29] value[30,35]
      childNodes[1]: Text[36,37] value="\n"
      childNodes[2]: Element[37,77] name="title" name[38,43] content[44,69] startTag[37,44] endTag[69,77]
        childNodes: Text[44,69] value="invariants & entities"
      childNodes[3]: Text[77,78] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[78,214] name="div" name[79,82] content[140,208] startTag[78,140] endTag[208,214]
        attributes[0]: Attribute[83,93] name="data-a" value="one" name[83,89] value[90,93]
        attributes[1]: Attribute[94,115] name="data-b" value="two \"quoted\"" name[94,100] value[102,114]
        attributes[2]: Attribute[116,139] name="data-c" value="three 'quoted'" name[116,122] value[124,138]
        childNodes[0]: Text[140,169] value="\n  A&B < C > D\n  "
        childNodes[1]: Element[169,207] name="input" selfClosing name[170,175] content[207,207] startTag[169,207]
          attributes[0]: Attribute[176,185] name="type" value="text" name[176,180] value[181,185]
          attributes[1]: Attribute[186,197] name="value" value="plain" name[186,191] value[192,197]
          attributes[2]: Attribute[198,206] name="disabled" name[198,206]
        childNodes[2]: Text[207,208] value="\n"
      childNodes[1]: Text[214,215] value="\n"
      childNodes[2]: Element[215,259] name="p" name[216,217] content[218,259] startTag[215,218]
        childNodes[0]: Text[218,239] value="Optional end tag for "
        childNodes[1]: Element[239,259] name="em" name[240,242] content[243,259] startTag[239,243]
          childNodes: Text[243,259] value="nested emphasis\n"
```

## parses: errors

```
warning[259,259]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<meta charset="utf-8" />
<title>invariants &amp; entities</title>
<div data-a="one" data-b='two "quoted"' data-c="three 'quoted'">
  A&amp;B &lt; C &#x3E; D
  <input type="text" value="plain" disabled />
</div>
<p>Optional end tag for <em>nested emphasis
</em></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=utf-8><title>invariants & entities</title><div data-a=one data-b='two "quoted"' data-c="three 'quoted'">
  A&B < C > D
  <input type=text value=plain disabled>
</div>
<p>Optional end tag for <em>nested emphasis
</em>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<meta charset=utf-8>
<title>invariants &amp; entities</title>
<div data-a=one data-b='two "quoted"' data-c="three 'quoted'">
  A&amp;B &lt; C &#x3E; D
  <input type=text value=plain disabled>
</div>
<p>Optional end tag for <em>nested emphasis

```
