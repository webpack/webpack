## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,9] ident[9,25] colon[25,26] whitespace[26,31] function[31,47|31,46] ident[47,49] whitespace[49,50] ident[50,53] comma[53,54] whitespace[54,55] ident[55,59] comma[59,60] whitespace[60,61] ident[61,64] whitespace[64,65] percentage[65,69|65,68]integer right-parenthesis[69,70] comma[70,71] whitespace[71,76] comment[76,89|78,87|76,78]/* whitespace[89,94] function[94,120|94,119] dimension[120,125|120,122|122,125]integer comma[125,126] whitespace[126,127] ident[127,131] comma[131,132] whitespace[132,133] ident[133,139] whitespace[139,140] dimension[140,144|140,142|142,144]integer comma[144,145] whitespace[145,146] ident[146,151] whitespace[151,152] dimension[152,156|152,154|154,156]integer comma[156,157] whitespace[157,158] ident[158,162] whitespace[162,163] dimension[163,167|163,165|165,167]integer right-parenthesis[167,168] comma[168,169] whitespace[169,174] function[174,200|174,199] dimension[200,205|200,202|202,205]integer comma[205,206] whitespace[206,207] ident[207,211] comma[211,212] whitespace[212,213] ident[213,219] whitespace[219,220] dimension[220,224|220,222|222,224]integer comma[224,225] whitespace[225,226] ident[226,231] whitespace[231,232] dimension[232,236|232,234|234,236]integer comma[236,237] whitespace[237,238] ident[238,242] whitespace[242,243] dimension[243,247|243,245|245,247]integer right-parenthesis[247,248] semicolon[248,249] whitespace[249,253] ident[253,263] colon[263,264] whitespace[264,265] dimension[265,268|265,266|266,268]integer whitespace[268,269] dimension[269,272|269,270|270,272]integer whitespace[272,273] dimension[273,276|273,274|274,276]integer whitespace[276,277] ident[277,281] comma[281,282] whitespace[282,287] comment[287,360|289,358|287,289]/* whitespace[360,365] comment[365,438|367,436|365,367]/* whitespace[438,443] dimension[443,449|443,447|447,449]integer whitespace[449,450] comment[450,523|452,521|450,452]/* whitespace[523,524] dimension[524,530|524,528|528,530]integer whitespace[530,531] comment[531,589|533,587|531,533]/* whitespace[589,590] dimension[590,593|590,591|591,593]integer whitespace[593,594] function[594,600|594,599] ident[600,604] whitespace[604,605] number[605,616]number whitespace[616,617] number[617,628]number whitespace[628,629] number[629,640]number right-parenthesis[640,641] comma[641,642] whitespace[642,647] dimension[647,652|647,650|650,652]integer whitespace[652,653] dimension[653,657|653,655|655,657]integer whitespace[657,658] dimension[658,661|658,659|659,661]integer whitespace[661,662] ident[662,671] semicolon[671,672] whitespace[672,673] right-curly-bracket[673,674] whitespace[674,675] end=675
```

## parses: tree

```
Stylesheet[0,675]
  rules: QualifiedRule[0,674] block[5,674]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[9,248] name="background-image" name[9,25] value[31,248]
      value[0]: Function[31,70] name="linear-gradient" name[31,46]
        value[0]: Ident[47,49] value="to"
        value[1]: Whitespace[49,50] value=" "
        value[2]: Ident[50,53] value="top"
        value[3]: Comma[53,54] value=","
        value[4]: Whitespace[54,55] value=" "
        value[5]: Ident[55,59] value="blue"
        value[6]: Comma[59,60] value=","
        value[7]: Whitespace[60,61] value=" "
        value[8]: Ident[61,64] value="red"
        value[9]: Whitespace[64,65] value=" "
        value[10]: Percentage[65,69] value=100 integer value[65,68]
      value[1]: Comma[70,71] value=","
      value[2]: Whitespace[71,76] value="\n    "
      value[3]: Whitespace[89,94] value="\n    "
      value[4]: Function[94,168] name="repeating-linear-gradient" name[94,119]
        value[0]: Dimension[120,125] name="deg" value=90 integer name[122,125] value[120,122]
        value[1]: Comma[125,126] value=","
        value[2]: Whitespace[126,127] value=" "
        value[3]: Ident[127,131] value="pink"
        value[4]: Comma[131,132] value=","
        value[5]: Whitespace[132,133] value=" "
        value[6]: Ident[133,139] value="yellow"
        value[7]: Whitespace[139,140] value=" "
        value[8]: Dimension[140,144] name="px" value=20 integer name[142,144] value[140,142]
        value[9]: Comma[144,145] value=","
        value[10]: Whitespace[145,146] value=" "
        value[11]: Ident[146,151] value="green"
        value[12]: Whitespace[151,152] value=" "
        value[13]: Dimension[152,156] name="px" value=20 integer name[154,156] value[152,154]
        value[14]: Comma[156,157] value=","
        value[15]: Whitespace[157,158] value=" "
        value[16]: Ident[158,162] value="pink"
        value[17]: Whitespace[162,163] value=" "
        value[18]: Dimension[163,167] name="px" value=40 integer name[165,167] value[163,165]
      value[5]: Comma[168,169] value=","
      value[6]: Whitespace[169,174] value="\n    "
      value[7]: Function[174,248] name="repeating-linear-gradient" name[174,199]
        value[0]: Dimension[200,205] name="deg" value=90 integer name[202,205] value[200,202]
        value[1]: Comma[205,206] value=","
        value[2]: Whitespace[206,207] value=" "
        value[3]: Ident[207,211] value="pink"
        value[4]: Comma[211,212] value=","
        value[5]: Whitespace[212,213] value=" "
        value[6]: Ident[213,219] value="yellow"
        value[7]: Whitespace[219,220] value=" "
        value[8]: Dimension[220,224] name="px" value=20 integer name[222,224] value[220,222]
        value[9]: Comma[224,225] value=","
        value[10]: Whitespace[225,226] value=" "
        value[11]: Ident[226,231] value="green"
        value[12]: Whitespace[231,232] value=" "
        value[13]: Dimension[232,236] name="px" value=20 integer name[234,236] value[232,234]
        value[14]: Comma[236,237] value=","
        value[15]: Whitespace[237,238] value=" "
        value[16]: Ident[238,242] value="pink"
        value[17]: Whitespace[242,243] value=" "
        value[18]: Dimension[243,247] name="px" value=40 integer name[245,247] value[243,245]
    declarations[1]: Declaration[253,671] name="box-shadow" name[253,263] value[265,671]
      value[0]: Dimension[265,268] name="px" value=2 integer name[266,268] value[265,266]
      value[1]: Whitespace[268,269] value=" "
      value[2]: Dimension[269,272] name="px" value=2 integer name[270,272] value[269,270]
      value[3]: Whitespace[272,273] value=" "
      value[4]: Dimension[273,276] name="px" value=4 integer name[274,276] value[273,274]
      value[5]: Whitespace[276,277] value=" "
      value[6]: Ident[277,281] value="gray"
      value[7]: Comma[281,282] value=","
      value[8]: Whitespace[282,287] value="\n    "
      value[9]: Whitespace[360,365] value="\n    "
      value[10]: Whitespace[438,443] value="\n    "
      value[11]: Dimension[443,449] name="px" value=1000 integer name[447,449] value[443,447]
      value[12]: Whitespace[449,450] value=" "
      value[13]: Whitespace[523,524] value=" "
      value[14]: Dimension[524,530] name="px" value=1000 integer name[528,530] value[524,528]
      value[15]: Whitespace[530,531] value=" "
      value[16]: Whitespace[589,590] value=" "
      value[17]: Dimension[590,593] name="px" value=2 integer name[591,593] value[590,591]
      value[18]: Whitespace[593,594] value=" "
      value[19]: Function[594,641] name="color" name[594,599]
        value[0]: Ident[600,604] value="srgb"
        value[1]: Whitespace[604,605] value=" "
        value[2]: Number[605,616] value=0.555555555 value[605,616]
        value[3]: Whitespace[616,617] value=" "
        value[4]: Number[617,628] value=0.555555555 value[617,628]
        value[5]: Whitespace[628,629] value=" "
        value[6]: Number[629,640] value=0.555555555 value[629,640]
      value[20]: Comma[641,642] value=","
      value[21]: Whitespace[642,647] value="\n    "
      value[22]: Dimension[647,652] name="px" value=100 integer name[650,652] value[647,650]
      value[23]: Whitespace[652,653] value=" "
      value[24]: Dimension[653,657] name="px" value=-1 integer name[655,657] value[653,655]
      value[25]: Whitespace[657,658] value=" "
      value[26]: Dimension[658,661] name="px" value=2 integer name[659,661] value[658,659]
      value[27]: Whitespace[661,662] value=" "
      value[28]: Ident[662,671] value="lightgray"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background-image:
    linear-gradient(to top, blue, red 100%),
    /* texture */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px);

  box-shadow:
    2px 2px 4px gray,
    /* long long long long long long long long long long long long comment */
    /* long long long long long long long long long long long long comment */
    1000px
      /* long long long long long long long long long long long long comment */
      1000px /* long long long long long long long long long comment */ 2px
      color(srgb 0.555555555 0.555555555 0.555555555),
    100px -1px 2px lightgray;
}

```

## prints {"mode":"minify"}: code

```
.foo{background-image:linear-gradient(0deg,blue,red),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px);box-shadow:2px 2px 4px gray,1000px 1000px 2px#8e8e8e,100px -1px 2px#d3d3d3}
```

## prints {"mode":"copy"}: code

```
.foo {
  background-image:
    linear-gradient(to top, blue, red 100%),
    /* texture */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px);

  box-shadow: 2px 2px 4px gray,
    /* long long long long long long long long long long long long comment */
    /* long long long long long long long long long long long long comment */
    1000px /* long long long long long long long long long long long long comment */ 1000px /* long long long long long long long long long comment */ 2px color(srgb 0.555555555 0.555555555 0.555555555),
    100px -1px 2px lightgray;
}

```
