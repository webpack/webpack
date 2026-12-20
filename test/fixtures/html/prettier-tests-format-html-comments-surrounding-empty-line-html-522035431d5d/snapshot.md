## tokenizes: tokens

```
open[0,4|1,3] comment[4,16|8,13|4,8]<!-- open[16,20|17,19] text[20,25] close[25,30|27,29] comment[30,53|34,50|30,34]<!-- open[53,57|54,56] text[57,63] close[63,68|65,67] comment[68,113|72,110|68,72]<!-- open[113,117|114,116] text[117,123] close[123,128|125,127] comment[128,175|132,172|128,132]<!-- close[175,180|177,179] text[180,181] open[181,187|182,186] comment[187,195|191,192|187,191]<!-- open[195,201|196,200] text[201,202] close[202,209|204,208] comment[209,217|213,214|209,213]<!-- open[217,223|218,222] text[223,224] close[224,231|226,230] comment[231,239|235,236|231,235]<!-- close[239,246|241,245] text[246,248] open[248,254|249,253] comment[254,264|258,261|254,258]<!-- open[264,270|265,269] text[270,271] close[271,278|273,277] comment[278,288|282,285|278,282]<!-- open[288,294|289,293] text[294,295] close[295,302|297,301] comment[302,312|306,309|302,306]<!-- close[312,319|314,318] text[319,321] open[321,327|322,326] comment[327,337|331,334|327,331]<!-- open[337,343|338,342] text[343,344] close[344,351|346,350] comment[351,361|355,358|351,355]<!-- open[361,367|362,366] text[367,368] close[368,375|370,374] comment[375,385|379,382|375,379]<!-- close[385,392|387,391] text[392,397] comment[397,404|401,401|397,401]<!-- text[404,412] comment[412,420|416,417|412,416]<!-- text[420,425] comment[425,442|429,439|425,429]<!-- text[442,444] comment[444,571|448,568|444,448]<!-- text[571,573] comment[573,710|577,707|573,577]<!-- text[710,711] end=711
```

## parses: tree

```
Document[0,711]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,180] name="ul" name[1,3] content[4,175] startTag[0,4] endTag[175,180]
        childNodes[0]: Comment[4,16] value=" 123\n"
        childNodes[1]: Element[16,30] name="li" name[17,19] content[20,25] startTag[16,20] endTag[25,30]
          childNodes: Text[20,25] value="First"
        childNodes[2]: Comment[30,53] value=" 123\n456\n   789\n"
        childNodes[3]: Element[53,68] name="li" name[54,56] content[57,63] startTag[53,57] endTag[63,68]
          childNodes: Text[57,63] value="Second"
        childNodes[4]: Comment[68,113] value="\n\n\n    123\n       456\n          789\n\n\n"
        childNodes[5]: Element[113,128] name="li" name[114,116] content[117,123] startTag[113,117] endTag[123,128]
          childNodes: Text[117,123] value="Second"
        childNodes[6]: Comment[128,175] value="\n\n\n           123\n        456\n    789\n\n\n"
      childNodes[1]: Text[180,181] value="\n"
      childNodes[2]: Element[181,246] name="span" name[182,186] content[187,239] startTag[181,187] endTag[239,246]
        childNodes[0]: Comment[187,195] value="\n"
        childNodes[1]: Element[195,209] name="span" name[196,200] content[201,202] startTag[195,201] endTag[202,209]
          childNodes: Text[201,202] value="a"
        childNodes[2]: Comment[209,217] value="\n"
        childNodes[3]: Element[217,231] name="span" name[218,222] content[223,224] startTag[217,223] endTag[224,231]
          childNodes: Text[223,224] value="b"
        childNodes[4]: Comment[231,239] value="\n"
      childNodes[3]: Text[246,248] value="\n\n"
      childNodes[4]: Element[248,319] name="span" name[249,253] content[254,312] startTag[248,254] endTag[312,319]
        childNodes[0]: Comment[254,264] value=" 1\n"
        childNodes[1]: Element[264,278] name="span" name[265,269] content[270,271] startTag[264,270] endTag[271,278]
          childNodes: Text[270,271] value="a"
        childNodes[2]: Comment[278,288] value=" 2\n"
        childNodes[3]: Element[288,302] name="span" name[289,293] content[294,295] startTag[288,294] endTag[295,302]
          childNodes: Text[294,295] value="b"
        childNodes[4]: Comment[302,312] value=" 3\n"
      childNodes[5]: Text[319,321] value="\n\n"
      childNodes[6]: Element[321,392] name="span" name[322,326] content[327,385] startTag[321,327] endTag[385,392]
        childNodes[0]: Comment[327,337] value="\n1 "
        childNodes[1]: Element[337,351] name="span" name[338,342] content[343,344] startTag[337,343] endTag[344,351]
          childNodes: Text[343,344] value="a"
        childNodes[2]: Comment[351,361] value="\n2 "
        childNodes[3]: Element[361,375] name="span" name[362,366] content[367,368] startTag[361,367] endTag[368,375]
          childNodes: Text[367,368] value="b"
        childNodes[4]: Comment[375,385] value="\n3 "
      childNodes[7]: Text[392,397] value="\n\n123"
      childNodes[8]: Comment[397,404]
      childNodes[9]: Text[404,412] value="456\n\n123"
      childNodes[10]: Comment[412,420] value="x"
      childNodes[11]: Text[420,425] value="456\n\n"
      childNodes[12]: Comment[425,442] value=" A\n     B "
      childNodes[13]: Text[442,444] value="\n\n"
      childNodes[14]: Comment[444,571] value="\nThe null hero's name is {{nullHero.name}}\n\nSee console log:\n  TypeError: Cannot read property 'name' of null in [null]\n"
      childNodes[15]: Text[571,573] value="\n\n"
      childNodes[16]: Comment[573,710] value="\n    The null hero's name is {{nullHero.name}}\n\n    See console log:\n    TypeError: Cannot read property 'name' of null in [null]\n"
      childNodes[17]: Text[710,711] value="\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><!-- 123
--><li>First</li><!-- 123
456
   789
--><li>Second</li><!--


    123
       456
          789


--><li>Second</li><!--


           123
        456
    789


--></ul>
<span><!--
--><span>a</span><!--
--><span>b</span><!--
--></span>

<span><!-- 1
--><span>a</span><!-- 2
--><span>b</span><!-- 3
--></span>

<span><!--
1 --><span>a</span><!--
2 --><span>b</span><!--
3 --></span>

123<!---->456

123<!--x-->456

<!-- A
     B -->

<!--
The null hero's name is {{nullHero.name}}

See console log:
  TypeError: Cannot read property 'name' of null in [null]
-->

<!--
    The null hero's name is {{nullHero.name}}

    See console log:
    TypeError: Cannot read property 'name' of null in [null]
-->

```

## prints {"mode":"minify"}: code

```
<ul><li>First<li>Second<li>Second</ul>
<span><span>a</span><span>b</span></span>

<span><span>a</span><span>b</span></span>

<span><span>a</span><span>b</span></span>

123456

123456







```
