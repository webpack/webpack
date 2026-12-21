## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,25|26,28] open[15,29|16,20] open[29,35|30,34] attr[41,48|49,54] open[35,55|36,40] open[55,62|56,61] text[62,63] close[63,71|65,70] close[71,78|73,77] open[78,84|79,83] attr[89,94|96,101|95,96|101,102]" attr[103,109|110,111] attr[112,114|115,117] attr[118,124|-1,-1] open[84,125|85,88] attr[131,136|137,138] open[125,139|126,130] text[139,140] close[140,147|142,146] close[147,153|149,152] attr[158,160|161,163] attr[164,170|-1,-1] attr[171,176|178,183|177,178|183,184]" attr[185,191|192,193] open[153,194|154,157] attr[200,205|206,207] open[194,208|195,199] text[208,209] close[209,216|211,215] close[216,222|218,221] attr[227,233|234,235] attr[236,241|243,248|242,243|248,249]" attr[250,256|-1,-1] attr[257,259|260,262] open[222,263|223,226] attr[269,274|275,276] open[263,277|264,268] text[277,278] close[278,285|280,284] close[285,291|287,290] attr[296,303|305,312|304,305|312,313]" open[291,314|292,295] attr[320,322|323,324] attr[325,327|328,329] open[314,332|315,319|330,331]/ close[332,338|334,337] open[338,345|339,344] open[345,349|346,348] attr[353,360|361,362] open[349,363|350,352] text[363,364] close[364,372|366,371] attr[375,379|380,382] attr[383,387|389,396|388,389|396,397]" open[372,398|373,374] text[398,399] close[399,403|401,402] close[403,410|405,409] close[410,417|412,416] end=417
```

## parses: tree

```
Document[0,417]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,417] name="html" name[16,20] content[29,410] startTag[15,29] endTag[410,417]
    attributes: Attribute[21,28] name="lang" value="en" name[21,25] value[26,28]
    childNodes[0]: Element[29,71] name="head" name[30,34] content[35,71] startTag[29,35]
      childNodes[0]: Element[35,55] name="meta" selfClosing name[36,40] content[55,55] startTag[35,55]
        attributes: Attribute[41,54] name="charset" value="utf-8" name[41,48] value[49,54]
      childNodes[1]: Element[55,71] name="title" name[56,61] content[62,63] startTag[55,62] endTag[63,71]
        childNodes: Text[62,63] value="t"
    childNodes[1]: Element[78,417] name="body" name[79,83] content[84,417] startTag[78,84]
      childNodes[0]: Element[84,153] name="div" name[85,88] content[125,147] startTag[84,125] endTag[147,153]
        attributes[0]: Attribute[89,102] name="class" value="c b a" name[89,94] value[96,101]
        attributes[1]: Attribute[103,111] name="data-z" value="1" name[103,109] value[110,111]
        attributes[2]: Attribute[112,117] name="id" value="n1" name[112,114] value[115,117]
        attributes[3]: Attribute[118,124] name="hidden" name[118,124]
        childNodes: Element[125,147] name="span" name[126,130] content[139,140] startTag[125,139] endTag[140,147]
          attributes: Attribute[131,138] name="class" value="x" name[131,136] value[137,138]
          childNodes: Text[139,140] value="t"
      childNodes[1]: Element[153,222] name="div" name[154,157] content[194,216] startTag[153,194] endTag[216,222]
        attributes[0]: Attribute[158,163] name="id" value="n2" name[158,160] value[161,163]
        attributes[1]: Attribute[164,170] name="hidden" name[164,170]
        attributes[2]: Attribute[171,184] name="class" value="a c b" name[171,176] value[178,183]
        attributes[3]: Attribute[185,193] name="data-z" value="1" name[185,191] value[192,193]
        childNodes: Element[194,216] name="span" name[195,199] content[208,209] startTag[194,208] endTag[209,216]
          attributes: Attribute[200,207] name="class" value="x" name[200,205] value[206,207]
          childNodes: Text[208,209] value="t"
      childNodes[2]: Element[222,291] name="div" name[223,226] content[263,285] startTag[222,263] endTag[285,291]
        attributes[0]: Attribute[227,235] name="data-z" value="1" name[227,233] value[234,235]
        attributes[1]: Attribute[236,249] name="class" value="b c a" name[236,241] value[243,248]
        attributes[2]: Attribute[250,256] name="hidden" name[250,256]
        attributes[3]: Attribute[257,262] name="id" value="n3" name[257,259] value[260,262]
        childNodes: Element[263,285] name="span" name[264,268] content[277,278] startTag[263,277] endTag[278,285]
          attributes: Attribute[269,276] name="class" value="x" name[269,274] value[275,276]
          childNodes: Text[277,278] value="t"
      childNodes[3]: Element[291,338] name="svg" svg name[292,295] content[314,332] startTag[291,314] endTag[332,338]
        attributes: Attribute[296,313] name="viewBox" value="0 0 1 1" name[296,303] value[305,312]
        childNodes: Element[314,332] name="rect" svg selfClosing name[315,319] content[332,332] startTag[314,332]
          attributes[0]: Attribute[320,324] name="zz" value="1" name[320,322] value[323,324]
          attributes[1]: Attribute[325,329] name="aa" value="2" name[325,327] value[328,329]
      childNodes[4]: Element[338,372] name="table" name[339,344] content[345,364] startTag[338,345] endTag[364,372]
        childNodes: Element[345,372] name="tbody" name[346,348] content[349,372]
          childNodes: Element[345,372] name="tr" name[346,348] content[349,372] startTag[345,349]
            childNodes: Element[349,372] name="td" name[350,352] content[363,372] startTag[349,363]
              attributes: Attribute[353,362] name="colspan" value="2" name[353,360] value[361,362]
              childNodes: Text[363,364] value="c"
      childNodes[5]: Element[372,403] name="a" name[373,374] content[398,399] startTag[372,398] endTag[399,403]
        attributes[0]: Attribute[375,382] name="href" value="/x" name[375,379] value[380,382]
        attributes[1]: Attribute[383,397] name="ping" value="/p1 /p2" name[383,387] value[389,396]
        childNodes: Text[398,399] value="l"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html lang="en"
  ><head><meta charset="utf-8" /><title>t</title></head
  ><body
    ><div class="c b a" data-z="1" id="n1" hidden><span class="x">t</span></div
    ><div id="n2" hidden class="a c b" data-z="1"><span class="x">t</span></div
    ><div data-z="1" class="b c a" hidden id="n3"><span class="x">t</span></div
    ><svg viewBox="0 0 1 1"><rect zz="1" aa="2" /></svg
    ><table><tr><td colspan="2">c</td></tr></table
    ><a href="/x" ping="/p1 /p2">l</a></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="c b a" data-z=1 id=n1 hidden><span class=x>t</span></div><div id=n2 hidden class="a c b" data-z=1><span class=x>t</span></div><div data-z=1 class="b c a" hidden id=n3><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz=1 aa=2 /></svg><table><tr><td colspan=2>c</table><a href=/x ping="/p1 /p2">l</a></body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="c b a" data-z=1 id=n1 hidden><span class=x>t</span></div><div id=n2 hidden class="a c b" data-z=1><span class=x>t</span></div><div data-z=1 class="b c a" hidden id=n3><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz=1 aa=2 /></svg><table><tr><td colspan=2>c</table><a href=/x ping="/p1 /p2">l</a></body></html>
```
