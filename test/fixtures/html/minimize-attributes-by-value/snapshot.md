## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] open[29,36|30,35] text[36,55] close[55,63|57,62] close[63,70|65,69] text[70,71] open[71,77|72,76] text[77,78] attr[84,90|91,94] attr[95,101|102,103] open[78,104|79,83] attr[112,116|117,123] attr[124,134|135,139] open[104,140|105,111] text[140,141] close[141,150|143,149] close[150,157|152,156] text[157,158] attr[165,169|170,174] attr[175,184|185,192] attr[193,200|201,208] attr[209,217|218,226] open[158,227|159,164] text[227,228] attr[233,236|237,242] attr[243,254|255,264] attr[265,273|274,279] open[228,280|229,232] text[280,281] attr[286,301|302,306] attr[307,316|317,321] attr[322,332|333,337] open[281,338|282,285] text[338,339] close[339,345|341,344] text[345,346] attr[353,358|359,364] open[346,365|347,352] text[365,366] attr[373,374|375,376] open[366,377|367,372] text[377,378] attr[383,388|390,392|389,390|392,393]" open[378,394|379,382] text[394,395] close[395,401|397,400] text[401,402] attr[409,413|414,423] attr[424,427|428,433] open[402,434|403,408] text[434,435] close[435,442|437,441] text[442,443] close[443,450|445,449] text[450,451] end=451
```

## parses: tree

```
Document[0,451]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,451] name="html" name[17,21] content[22,451] startTag[16,22]
    childNodes[0]: Element[23,63] name="head" name[24,28] content[29,63] startTag[23,29]
      childNodes: Element[29,63] name="title" name[30,35] content[36,55] startTag[29,36] endTag[55,63]
        childNodes: Text[36,55] value="attributes by value"
    childNodes[1]: Text[70,71] value="\n"
    childNodes[2]: Element[71,451] name="body" name[72,76] content[77,451] startTag[71,77]
      childNodes[0]: Text[77,78] value="\n"
      childNodes[1]: Element[78,104] name="form" name[79,83] content[104,104] startTag[78,104]
        attributes[0]: Attribute[84,94] name="method" value="GET" name[84,90] value[91,94]
        attributes[1]: Attribute[95,103] name="action" value="a" name[95,101] value[102,103]
        childNodes: Element[104,150] name="button" name[105,111] content[140,141] startTag[104,140] endTag[141,150]
          attributes[0]: Attribute[112,123] name="type" value="SUBMIT" name[112,116] value[117,123]
          attributes[1]: Attribute[124,139] name="formmethod" value="POST" name[124,134] value[135,139]
          childNodes: Text[140,141] value="s"
      childNodes[2]: Text[157,158] value="\n"
      childNodes[3]: Element[158,227] name="input" selfClosing name[159,164] content[227,227] startTag[158,227]
        attributes[0]: Attribute[165,174] name="type" value="TEXT" name[165,169] value[170,174]
        attributes[1]: Attribute[175,192] name="inputmode" value="NUMERIC" name[175,184] value[185,192]
        attributes[2]: Attribute[193,208] name="checked" value="checked" name[193,200] value[201,208]
        attributes[3]: Attribute[209,226] name="disabled" value="disabled" name[209,217] value[218,226]
      childNodes[4]: Text[227,228] value="\n"
      childNodes[5]: Element[228,280] name="img" selfClosing name[229,232] content[280,280] startTag[228,280]
        attributes[0]: Attribute[233,242] name="src" value="a.png" name[233,236] value[237,242]
        attributes[1]: Attribute[243,264] name="crossorigin" value="ANONYMOUS" name[243,254] value[255,264]
        attributes[2]: Attribute[265,279] name="decoding" value="ASYNC" name[265,273] value[274,279]
      childNodes[6]: Text[280,281] value="\n"
      childNodes[7]: Element[281,345] name="div" name[282,285] content[338,339] startTag[281,338] endTag[339,345]
        attributes[0]: Attribute[286,306] name="contenteditable" value="TRUE" name[286,301] value[302,306]
        attributes[1]: Attribute[307,321] name="draggable" value="TRUE" name[307,316] value[317,321]
        attributes[2]: Attribute[322,337] name="spellcheck" value="TRUE" name[322,332] value[333,337]
        childNodes: Text[338,339] value="x"
      childNodes[8]: Text[345,346] value="\n"
      childNodes[9]: Element[346,365] name="input" selfClosing name[347,352] content[365,365] startTag[346,365]
        attributes: Attribute[353,364] name="value" value="&" name[353,358] value[359,364]
      childNodes[10]: Text[365,366] value="\n"
      childNodes[11]: Element[366,377] name="img" selfClosing name[367,372] content[377,377]
        attributes: Attribute[373,376] name="c" value="f" name[373,374] value[375,376]
      childNodes[12]: Text[377,378] value="\n"
      childNodes[13]: Element[378,401] name="div" name[379,382] content[394,395] startTag[378,394] endTag[395,401]
        attributes: Attribute[383,393] name="class" value="  " name[383,388] value[390,392]
        childNodes: Text[394,395] value="y"
      childNodes[14]: Text[401,402] value="\n"
      childNodes[15]: Element[402,434] name="track" selfClosing name[403,408] content[434,434] startTag[402,434]
        attributes[0]: Attribute[409,423] name="kind" value="SUBTITLES" name[409,413] value[414,423]
        attributes[1]: Attribute[424,433] name="src" value="t.vtt" name[424,427] value[428,433]
      childNodes[16]: Text[434,451] value="\n\n\n"
```

## parses: errors

```
warning[366,377]:unexpected-start-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head><title>attributes by value</title></head>
<body>
<form method="GET" action="a"
      ><button type="SUBMIT" formmethod="POST">s</button></form
    >
<input type="TEXT" inputmode="NUMERIC" checked="checked" disabled="disabled" />
<img src="a.png" crossorigin="ANONYMOUS" decoding="ASYNC" />
<div contenteditable="TRUE" draggable="TRUE" spellcheck="TRUE">x</div>
<input value="&amp;" />
<img c="f" />
<div class="  ">y</div>
<track kind="SUBTITLES" src="t.vtt" />
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>attributes by value</title></head><body>
<form method=get action=a><button type=submit formmethod=post>s</button></form>
<input type=text inputmode=numeric checked disabled>
<img src=a.png crossorigin=anonymous decoding=async>
<div contenteditable=true draggable=true spellcheck=true>x</div>
<input value=&>
<img c=f>
<div class>y</div>
<track kind=subtitles src=t.vtt>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head><title>attributes by value</title></head>
<body>
<form method=GET action=a><button type=SUBMIT formmethod=POST>s</button></form>
<input type=TEXT inputmode=NUMERIC checked=checked disabled=disabled>
<img src=a.png crossorigin=ANONYMOUS decoding=ASYNC>
<div contenteditable=TRUE draggable=TRUE spellcheck=TRUE>x</div>
<input value=&amp;>
<image c=f>
<div class="  ">y</div>
<track kind=SUBTITLES src=t.vtt>
</body>
</html>

```
