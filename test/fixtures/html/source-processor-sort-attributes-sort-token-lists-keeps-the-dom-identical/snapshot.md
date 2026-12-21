## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,25|26,28] open[15,29|16,20] open[29,35|30,34] attr[41,48|49,54] open[35,55|36,40] open[55,62|56,61] text[62,63] close[63,71|65,70] close[71,78|73,77] open[78,84|79,83] attr[89,94|96,101|95,96|101,102]" attr[103,109|111,112|110,111|112,113]" attr[114,116|118,120|117,118|120,121]" attr[122,128|-1,-1] open[84,129|85,88] attr[135,140|141,142] open[129,143|130,134] text[143,144] close[144,151|146,150] close[151,157|153,156] attr[162,164|166,168|165,166|168,169]" attr[170,176|-1,-1] attr[177,182|184,189|183,184|189,190]" attr[191,197|199,200|198,199|200,201]" open[157,202|158,161] attr[208,213|214,215] open[202,216|203,207] text[216,217] close[217,224|219,223] close[224,230|226,229] attr[235,241|243,244|242,243|244,245]" attr[246,251|253,258|252,253|258,259]" attr[260,266|-1,-1] attr[267,269|271,273|270,271|273,274]" open[230,275|231,234] attr[281,286|287,288] open[275,289|276,280] text[289,290] close[290,297|292,296] close[297,303|299,302] attr[308,315|317,324|316,317|324,325]" open[303,326|304,307] attr[332,334|336,337|335,336|337,338]" attr[339,341|343,344|342,343|344,345]" open[326,347|327,331|345,346]/ close[347,353|349,352] open[353,360|354,359] open[360,364|361,363] attr[368,375|376,377] open[364,378|365,367] text[378,379] close[379,387|381,386] attr[390,394|396,398|395,396|398,399]" attr[400,404|406,413|405,406|413,414]" open[387,415|388,389] text[415,416] close[416,420|418,419] close[420,427|422,426] close[427,434|429,433] end=434
```

## parses: tree

```
Document[0,434]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,434] name="html" name[16,20] content[29,427] startTag[15,29] endTag[427,434]
    attributes: Attribute[21,28] name="lang" value="en" name[21,25] value[26,28]
    childNodes[0]: Element[29,71] name="head" name[30,34] content[35,71] startTag[29,35]
      childNodes[0]: Element[35,55] name="meta" selfClosing name[36,40] content[55,55] startTag[35,55]
        attributes: Attribute[41,54] name="charset" value="utf-8" name[41,48] value[49,54]
      childNodes[1]: Element[55,71] name="title" name[56,61] content[62,63] startTag[55,62] endTag[63,71]
        childNodes: Text[62,63] value="t"
    childNodes[1]: Element[78,434] name="body" name[79,83] content[84,434] startTag[78,84]
      childNodes[0]: Element[84,157] name="div" name[85,88] content[129,151] startTag[84,129] endTag[151,157]
        attributes[0]: Attribute[89,102] name="class" value="c b a" name[89,94] value[96,101]
        attributes[1]: Attribute[103,113] name="data-z" value="1" name[103,109] value[111,112]
        attributes[2]: Attribute[114,121] name="id" value="n1" name[114,116] value[118,120]
        attributes[3]: Attribute[122,128] name="hidden" name[122,128]
        childNodes: Element[129,151] name="span" name[130,134] content[143,144] startTag[129,143] endTag[144,151]
          attributes: Attribute[135,142] name="class" value="x" name[135,140] value[141,142]
          childNodes: Text[143,144] value="t"
      childNodes[1]: Element[157,230] name="div" name[158,161] content[202,224] startTag[157,202] endTag[224,230]
        attributes[0]: Attribute[162,169] name="id" value="n2" name[162,164] value[166,168]
        attributes[1]: Attribute[170,176] name="hidden" name[170,176]
        attributes[2]: Attribute[177,190] name="class" value="a c b" name[177,182] value[184,189]
        attributes[3]: Attribute[191,201] name="data-z" value="1" name[191,197] value[199,200]
        childNodes: Element[202,224] name="span" name[203,207] content[216,217] startTag[202,216] endTag[217,224]
          attributes: Attribute[208,215] name="class" value="x" name[208,213] value[214,215]
          childNodes: Text[216,217] value="t"
      childNodes[2]: Element[230,303] name="div" name[231,234] content[275,297] startTag[230,275] endTag[297,303]
        attributes[0]: Attribute[235,245] name="data-z" value="1" name[235,241] value[243,244]
        attributes[1]: Attribute[246,259] name="class" value="b c a" name[246,251] value[253,258]
        attributes[2]: Attribute[260,266] name="hidden" name[260,266]
        attributes[3]: Attribute[267,274] name="id" value="n3" name[267,269] value[271,273]
        childNodes: Element[275,297] name="span" name[276,280] content[289,290] startTag[275,289] endTag[290,297]
          attributes: Attribute[281,288] name="class" value="x" name[281,286] value[287,288]
          childNodes: Text[289,290] value="t"
      childNodes[3]: Element[303,353] name="svg" svg name[304,307] content[326,347] startTag[303,326] endTag[347,353]
        attributes: Attribute[308,325] name="viewBox" value="0 0 1 1" name[308,315] value[317,324]
        childNodes: Element[326,347] name="rect" svg selfClosing name[327,331] content[347,347] startTag[326,347]
          attributes[0]: Attribute[332,338] name="zz" value="1" name[332,334] value[336,337]
          attributes[1]: Attribute[339,345] name="aa" value="2" name[339,341] value[343,344]
      childNodes[4]: Element[353,387] name="table" name[354,359] content[360,379] startTag[353,360] endTag[379,387]
        childNodes: Element[360,387] name="tbody" name[361,363] content[364,387]
          childNodes: Element[360,387] name="tr" name[361,363] content[364,387] startTag[360,364]
            childNodes: Element[364,387] name="td" name[365,367] content[378,387] startTag[364,378]
              attributes: Attribute[368,377] name="colspan" value="2" name[368,375] value[376,377]
              childNodes: Text[378,379] value="c"
      childNodes[5]: Element[387,420] name="a" name[388,389] content[415,416] startTag[387,415] endTag[416,420]
        attributes[0]: Attribute[390,399] name="href" value="/x" name[390,394] value[396,398]
        attributes[1]: Attribute[400,414] name="ping" value="/p1 /p2" name[400,404] value[406,413]
        childNodes: Text[415,416] value="l"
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

## prints {"mode":"minify","sortAttributes":true}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="c b a" data-z=1 hidden id=n1><span class=x>t</span></div><div class="a c b" data-z=1 hidden id=n2><span class=x>t</span></div><div class="b c a" data-z=1 hidden id=n3><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz=1 aa=2 /></svg><table><tr><td colspan=2>c</table><a href=/x ping="/p1 /p2">l</a></body></html>
```

## prints {"mode":"minify","sortTokenLists":true}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="a b c" data-z=1 id=n1 hidden><span class=x>t</span></div><div id=n2 hidden class="a b c" data-z=1><span class=x>t</span></div><div data-z=1 class="a b c" hidden id=n3><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz=1 aa=2 /></svg><table><tr><td colspan=2>c</table><a href=/x ping="/p1 /p2">l</a></body></html>
```

## prints {"mode":"minify","sortAttributes":true,"sortTokenLists":true}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="a b c" data-z=1 hidden id=n1><span class=x>t</span></div><div class="a b c" data-z=1 hidden id=n2><span class=x>t</span></div><div class="a b c" data-z=1 hidden id=n3><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz=1 aa=2 /></svg><table><tr><td colspan=2>c</table><a href=/x ping="/p1 /p2">l</a></body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html lang=en><head><meta charset=utf-8><title>t</title></head><body><div class="c b a" data-z="1" id="n1" hidden><span class=x>t</span></div><div id="n2" hidden class="a c b" data-z="1"><span class=x>t</span></div><div data-z="1" class="b c a" hidden id="n3"><span class=x>t</span></div><svg viewBox="0 0 1 1"><rect zz="1" aa="2"/></svg><table><tr><td colspan=2>c</table><a href="/x" ping="/p1 /p2">l</a></body></html>
```
