## tokenizes: tokens

```
attr[5,8|10,18|9,10|18,19]" attr[20,23|25,29|24,25|29,30]" open[0,31|1,4] text[31,32] open[32,36|33,35] text[36,37] open[37,42|38,40|40,41]/ text[42,43] attr[50,54|56,60|55,56|60,61]" attr[62,70|-1,-1] open[43,71|44,49] text[71,72] attr[78,85|87,92|86,87|92,93]" open[72,94|73,77] text[94,95] attr[101,104|106,110|105,106|110,111]" attr[112,116|118,129|117,118|129,130]" open[95,131|96,100] text[131,132] end=132
```

## parses: tree

```
Document[0,132]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="img" selfClosing name[1,4] content[31,31] startTag[0,31]
        attributes[0]: Attribute[5,19] name="src" value="logo.png" name[5,8] value[10,18]
        attributes[1]: Attribute[20,30] name="alt" value="Logo" name[20,23] value[25,29]
      childNodes[1]: Text[31,32] value="\n"
      childNodes[2]: Element[32,36] name="br" selfClosing name[33,35] content[36,36] startTag[32,36]
      childNodes[3]: Text[36,37] value="\n"
      childNodes[4]: Element[37,42] name="hr" selfClosing name[38,40] content[42,42] startTag[37,42]
      childNodes[5]: Text[42,43] value="\n"
      childNodes[6]: Element[43,71] name="input" selfClosing name[44,49] content[71,71] startTag[43,71]
        attributes[0]: Attribute[50,61] name="type" value="text" name[50,54] value[56,60]
        attributes[1]: Attribute[62,70] name="required" name[62,70]
      childNodes[7]: Text[71,72] value="\n"
      childNodes[8]: Element[72,94] name="meta" selfClosing name[73,77] content[94,94] startTag[72,94]
        attributes: Attribute[78,93] name="charset" value="UTF-8" name[78,85] value[87,92]
      childNodes[9]: Text[94,95] value="\n"
      childNodes[10]: Element[95,131] name="link" selfClosing name[96,100] content[131,131] startTag[95,131]
        attributes[0]: Attribute[101,111] name="rel" value="icon" name[101,104] value[106,110]
        attributes[1]: Attribute[112,130] name="href" value="favicon.ico" name[112,116] value[118,129]
      childNodes[11]: Text[131,132] value="\n"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="logo.png" alt="Logo" />
<br />
<hr />
<input type="text" required />
<meta charset="UTF-8" />
<link rel="icon" href="favicon.ico" />

```

## prints {"mode":"minify"}: code

```
<img src=logo.png alt=Logo>
<br>
<hr>
<input type=text required>
<meta charset=UTF-8>
<link rel=icon href=favicon.ico>

```

## prints {"mode":"copy"}: code

```
<img src="logo.png" alt="Logo">
<br>
<hr/>
<input type="text" required>
<meta charset="UTF-8">
<link rel="icon" href="favicon.ico">

```
