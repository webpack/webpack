## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,17] ident[17,28] colon[28,29] whitespace[29,30] string[30,42|31,41] semicolon[42,43] whitespace[43,48] ident[48,51] colon[51,52] whitespace[52,53] function[53,57|53,56] string[57,80|58,79] right-parenthesis[80,81] semicolon[81,82] whitespace[82,87] ident[87,90] colon[90,91] whitespace[91,92] function[92,96|92,95] string[96,126|97,125] right-parenthesis[126,127] whitespace[127,128] function[128,135|128,134] string[135,154|136,153] right-parenthesis[154,155] comma[155,156] whitespace[156,161] function[161,165|161,164] string[165,189|166,188] right-parenthesis[189,190] whitespace[190,191] function[191,198|191,197] string[198,204|199,203] right-parenthesis[204,205] comma[205,206] whitespace[206,211] function[211,215|211,214] string[215,238|216,237] right-parenthesis[238,239] whitespace[239,240] function[240,247|240,246] string[247,257|248,256] right-parenthesis[257,258] comma[258,259] whitespace[259,264] function[264,268|264,267] string[268,278|269,277] right-parenthesis[278,279] whitespace[279,280] function[280,287|280,286] string[287,292|288,291] right-parenthesis[292,293] comma[293,294] whitespace[294,299] function[299,303|299,302] string[303,313|304,312] right-parenthesis[313,314] whitespace[314,315] function[315,322|315,321] string[322,327|323,326] right-parenthesis[327,328] comma[328,329] whitespace[329,334] function[334,338|334,337] string[338,372|339,371] right-parenthesis[372,373] whitespace[373,374] function[374,381|374,380] string[381,386|382,385] right-parenthesis[386,387] semicolon[387,388] whitespace[388,393] ident[393,404] colon[404,405] whitespace[405,406] ident[406,412] semicolon[412,413] whitespace[413,418] ident[418,428] colon[428,429] whitespace[429,430] ident[430,436] semicolon[436,437] whitespace[437,438] right-curly-bracket[438,439] whitespace[439,440] end=440
```

## parses: tree

```
Stylesheet[0,440]
  rules: AtRule[0,439] name="font-face" name[1,10] block[11,439]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[17,42] name="font-family" name[17,28] value[30,42]
      value: String[30,42] value="coolremote" value[31,41]
    declarations[1]: Declaration[48,81] name="src" name[48,51] value[53,81]
      value: Function[53,81] name="url" name[53,56]
        value: String[57,80] value="/fonts/coolremote.eot" value[58,79]
    declarations[2]: Declaration[87,387] name="src" name[87,90] value[92,387]
      value[0]: Function[92,127] name="url" name[92,95]
        value: String[96,126] value="/fonts/coolremote.eot?#iefix" value[97,125]
      value[1]: Whitespace[127,128] value=" "
      value[2]: Function[128,155] name="format" name[128,134]
        value: String[135,154] value="embedded-opentype" value[136,153]
      value[3]: Comma[155,156] value=","
      value[4]: Whitespace[156,161] value="\n    "
      value[5]: Function[161,190] name="url" name[161,164]
        value: String[165,189] value="/fonts/coolremote.woff" value[166,188]
      value[6]: Whitespace[190,191] value=" "
      value[7]: Function[191,205] name="format" name[191,197]
        value: String[198,204] value="woff" value[199,203]
      value[8]: Comma[205,206] value=","
      value[9]: Whitespace[206,211] value="\n    "
      value[10]: Function[211,239] name="url" name[211,214]
        value: String[215,238] value="/fonts/coolremote.ttf" value[216,237]
      value[11]: Whitespace[239,240] value=" "
      value[12]: Function[240,258] name="format" name[240,246]
        value: String[247,257] value="truetype" value[248,256]
      value[13]: Comma[258,259] value=","
      value[14]: Whitespace[259,264] value="\n    "
      value[15]: Function[264,279] name="url" name[264,267]
        value: String[268,278] value="/f/x.ttf" value[269,277]
      value[16]: Whitespace[279,280] value=" "
      value[17]: Function[280,293] name="format" name[280,286]
        value: String[287,292] value="svg" value[288,291]
      value[18]: Comma[293,294] value=","
      value[19]: Whitespace[294,299] value="\n    "
      value[20]: Function[299,314] name="url" name[299,302]
        value: String[303,313] value="/f/y.ttf" value[304,312]
      value[21]: Whitespace[314,315] value=" "
      value[22]: Function[315,328] name="format" name[315,321]
        value: String[322,327] value="svg" value[323,326]
      value[23]: Comma[328,329] value=","
      value[24]: Whitespace[329,334] value="\n    "
      value[25]: Function[334,373] name="url" name[334,337]
        value: String[338,372] value="/fonts/coolremote.svg#coolremote" value[339,371]
      value[26]: Whitespace[373,374] value=" "
      value[27]: Function[374,387] name="format" name[374,380]
        value: String[381,386] value="svg" value[382,385]
    declarations[3]: Declaration[393,412] name="font-weight" name[393,404] value[406,412]
      value: Ident[406,412] value="normal"
    declarations[4]: Declaration[418,436] name="font-style" name[418,428] value[430,436]
      value: Ident[430,436] value="normal"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "coolremote";
  src: url("/fonts/coolremote.eot");
  src:
    url("/fonts/coolremote.eot?#iefix") format("embedded-opentype"),
    url("/fonts/coolremote.woff") format("woff"),
    url("/fonts/coolremote.ttf") format("truetype"),
    url("/f/x.ttf") format("svg"),
    url("/f/y.ttf") format("svg"),
    url("/fonts/coolremote.svg#coolremote") format("svg");
  font-weight: normal;
  font-style: normal;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:coolremote;src:url(/fonts/coolremote.eot);src:url(/fonts/coolremote.eot?#iefix)format("embedded-opentype"),url(/fonts/coolremote.woff)format("woff"),url(/fonts/coolremote.ttf)format("truetype"),url(/f/x.ttf)format("svg"),url(/f/y.ttf)format("svg"),url(/fonts/coolremote.svg#coolremote)format("svg");font-weight:400;font-style:normal}
```

## prints {"mode":"copy"}: code

```
@font-face {
    font-family: "coolremote";
    src: url("/fonts/coolremote.eot");
    src: url("/fonts/coolremote.eot?#iefix") format("embedded-opentype"),
    url("/fonts/coolremote.woff") format("woff"),
    url("/fonts/coolremote.ttf") format("truetype"),
    url("/f/x.ttf") format("svg"),
    url("/f/y.ttf") format("svg"),
    url("/fonts/coolremote.svg#coolremote") format("svg");
    font-weight: normal;
    font-style: normal;
}

```
