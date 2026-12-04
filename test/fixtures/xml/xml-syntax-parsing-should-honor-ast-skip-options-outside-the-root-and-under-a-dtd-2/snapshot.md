## tokenizes: tokens

```
doctype[0,38|10,11|-1,-1|-1,-1|13,36] text[38,39] open[39,42|40,41] text[42,53] close[53,57|55,56] text[57,58] end=58
```

## parses: tree

```
Document[0,58]
  childNodes[0]: Doctype[0,38] name="r"
  childNodes[1]: Element[39,57] name="r" name[40,41] content[42,53] startTag[39,42] endTag[53,57]
    childNodes[0]: Text[42,43] value="a"
    childNodes[1]: Element[43,46] name="i"
      childNodes: Text[43,46] value="t"
    childNodes[2]: Text[43,53] value="ub&c"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "<i>t</i>u">]>
<r>a&e;b&amp;c</r>

```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,58]
  childNodes[0]: Doctype[0,38] name="r"
  childNodes[1]: Element[39,57] name="r" name[40,41] content[42,53] startTag[39,42] endTag[53,57]
    childNodes: Element[43,46] name="i"
```
