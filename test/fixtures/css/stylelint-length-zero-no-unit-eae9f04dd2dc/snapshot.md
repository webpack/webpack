## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,17|13,16] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] whitespace[21,22] function[22,27|22,26] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] whitespace[31,32] function[32,37|32,36] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] whitespace[41,42] function[42,47|42,46] dimension[47,50|47,48|48,50]integer right-parenthesis[50,51] whitespace[51,52] function[52,58|52,57] dimension[58,61|58,59|59,61]integer right-parenthesis[61,62] whitespace[62,63] function[63,68|63,67] dimension[68,71|68,69|69,71]integer right-parenthesis[71,72] whitespace[72,73] function[73,79|73,78] dimension[79,82|79,80|80,82]integer right-parenthesis[82,83] whitespace[83,84] function[84,88|84,87] dimension[88,91|88,89|89,91]integer right-parenthesis[91,92] whitespace[92,93] function[93,97|93,96] dimension[97,100|97,98|98,100]integer right-parenthesis[100,101] whitespace[101,102] function[102,108|102,107] dimension[108,111|108,109|109,111]integer right-parenthesis[111,112] whitespace[112,113] function[113,117|113,116] dimension[117,120|117,118|118,120]integer right-parenthesis[120,121] whitespace[121,122] function[122,126|122,125] dimension[126,129|126,127|127,129]integer right-parenthesis[129,130] whitespace[130,131] function[131,135|131,134] dimension[135,138|135,136|136,138]integer right-parenthesis[138,139] whitespace[139,140] function[140,144|140,143] dimension[144,147|144,145|145,147]integer right-parenthesis[147,148] whitespace[148,149] function[149,153|149,152] dimension[153,156|153,154|154,156]integer right-parenthesis[156,157] whitespace[157,158] function[158,162|158,161] dimension[162,165|162,163|163,165]integer right-parenthesis[165,166] whitespace[166,167] function[167,173|167,172] dimension[173,176|173,174|174,176]integer right-parenthesis[176,177] whitespace[177,178] function[178,183|178,182] dimension[183,186|183,184|184,186]integer right-parenthesis[186,187] whitespace[187,188] function[188,192|188,191] dimension[192,195|192,193|193,195]integer right-parenthesis[195,196] whitespace[196,197] function[197,202|197,201] dimension[202,205|202,203|203,205]integer right-parenthesis[205,206] whitespace[206,207] function[207,211|207,210] dimension[211,214|211,212|212,214]integer right-parenthesis[214,215] whitespace[215,216] right-curly-bracket[216,217] end=217
```

## parses: tree

```
Stylesheet[0,217]
  rules: QualifiedRule[0,217] block[2,217]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,216] name="padding" name[4,11] value[13,215]
      value[0]: Function[13,21] name="abs" name[13,16]
        value: Dimension[17,20] name="px" value=0 integer name[18,20] value[17,18]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Function[22,31] name="acos" name[22,26]
        value: Dimension[27,30] name="px" value=0 integer name[28,30] value[27,28]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Function[32,41] name="asin" name[32,36]
        value: Dimension[37,40] name="px" value=0 integer name[38,40] value[37,38]
      value[5]: Whitespace[41,42] value=" "
      value[6]: Function[42,51] name="atan" name[42,46]
        value: Dimension[47,50] name="px" value=0 integer name[48,50] value[47,48]
      value[7]: Whitespace[51,52] value=" "
      value[8]: Function[52,62] name="atan2" name[52,57]
        value: Dimension[58,61] name="px" value=0 integer name[59,61] value[58,59]
      value[9]: Whitespace[62,63] value=" "
      value[10]: Function[63,72] name="calc" name[63,67]
        value: Dimension[68,71] name="px" value=0 integer name[69,71] value[68,69]
      value[11]: Whitespace[72,73] value=" "
      value[12]: Function[73,83] name="clamp" name[73,78]
        value: Dimension[79,82] name="px" value=0 integer name[80,82] value[79,80]
      value[13]: Whitespace[83,84] value=" "
      value[14]: Function[84,92] name="cos" name[84,87]
        value: Dimension[88,91] name="px" value=0 integer name[89,91] value[88,89]
      value[15]: Whitespace[92,93] value=" "
      value[16]: Function[93,101] name="exp" name[93,96]
        value: Dimension[97,100] name="px" value=0 integer name[98,100] value[97,98]
      value[17]: Whitespace[101,102] value=" "
      value[18]: Function[102,112] name="hypot" name[102,107]
        value: Dimension[108,111] name="px" value=0 integer name[109,111] value[108,109]
      value[19]: Whitespace[112,113] value=" "
      value[20]: Function[113,121] name="log" name[113,116]
        value: Dimension[117,120] name="px" value=0 integer name[118,120] value[117,118]
      value[21]: Whitespace[121,122] value=" "
      value[22]: Function[122,130] name="max" name[122,125]
        value: Dimension[126,129] name="px" value=0 integer name[127,129] value[126,127]
      value[23]: Whitespace[130,131] value=" "
      value[24]: Function[131,139] name="min" name[131,134]
        value: Dimension[135,138] name="px" value=0 integer name[136,138] value[135,136]
      value[25]: Whitespace[139,140] value=" "
      value[26]: Function[140,148] name="mod" name[140,143]
        value: Dimension[144,147] name="px" value=0 integer name[145,147] value[144,145]
      value[27]: Whitespace[148,149] value=" "
      value[28]: Function[149,157] name="pow" name[149,152]
        value: Dimension[153,156] name="px" value=0 integer name[154,156] value[153,154]
      value[29]: Whitespace[157,158] value=" "
      value[30]: Function[158,166] name="rem" name[158,161]
        value: Dimension[162,165] name="px" value=0 integer name[163,165] value[162,163]
      value[31]: Whitespace[166,167] value=" "
      value[32]: Function[167,177] name="round" name[167,172]
        value: Dimension[173,176] name="px" value=0 integer name[174,176] value[173,174]
      value[33]: Whitespace[177,178] value=" "
      value[34]: Function[178,187] name="sign" name[178,182]
        value: Dimension[183,186] name="px" value=0 integer name[184,186] value[183,184]
      value[35]: Whitespace[187,188] value=" "
      value[36]: Function[188,196] name="sin" name[188,191]
        value: Dimension[192,195] name="px" value=0 integer name[193,195] value[192,193]
      value[37]: Whitespace[196,197] value=" "
      value[38]: Function[197,206] name="sqrt" name[197,201]
        value: Dimension[202,205] name="px" value=0 integer name[203,205] value[202,203]
      value[39]: Whitespace[206,207] value=" "
      value[40]: Function[207,215] name="tan" name[207,210]
        value: Dimension[211,214] name="px" value=0 integer name[212,214] value[211,212]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: abs(0px) acos(0px) asin(0px) atan(0px) atan2(0px) calc(0px)
    clamp(0px) cos(0px) exp(0px) hypot(0px) log(0px) max(0px) min(0px) mod(0px)
    pow(0px) rem(0px) round(0px) sign(0px) sin(0px) sqrt(0px) tan(0px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:0 acos(0px)asin(0px)atan(0px)atan2(0px)0 clamp(0px)cos(0px)exp(0px)0 log(0px)0 0 mod(0px)pow(0px)rem(0px)round(0px)calc(0)sin(0px)sqrt(0px)tan(0px)}
```

## prints {"mode":"copy"}: code

```
a { padding: abs(0px) acos(0px) asin(0px) atan(0px) atan2(0px) calc(0px) clamp(0px) cos(0px) exp(0px) hypot(0px) log(0px) max(0px) min(0px) mod(0px) pow(0px) rem(0px) round(0px) sign(0px) sin(0px) sqrt(0px) tan(0px) }
```
