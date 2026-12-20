## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] dimension[19,26|19,22|22,26]number right-parenthesis[26,27] whitespace[27,28] function[28,35|28,34] dimension[35,42|35,38|38,42]integer right-parenthesis[42,43] whitespace[43,44] function[44,51|44,50] dimension[51,58|51,54|54,58]number right-parenthesis[58,59] whitespace[59,60] function[60,66|60,65] dimension[66,73|66,69|69,73]number right-parenthesis[73,74] right-curly-bracket[74,75] whitespace[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,87] colon[87,88] function[88,95|88,94] dimension[95,101|95,97|97,101]integer right-parenthesis[101,102] whitespace[102,103] function[103,110|103,109] dimension[110,114|110,111|111,114]integer right-parenthesis[114,115] whitespace[115,116] function[116,123|116,122] dimension[123,128|123,124|124,128]integer right-parenthesis[128,129] whitespace[129,130] function[130,137|130,136] dimension[137,151|137,147|147,151]number right-parenthesis[151,152] right-curly-bracket[152,153] whitespace[153,154] ident[154,155] left-curly-bracket[155,156] ident[156,165] colon[165,166] function[166,173|166,172] function[173,178|173,177] dimension[178,185|178,181|181,185]number whitespace[185,186] delim[186,187] whitespace[187,188] number[188,189]integer right-parenthesis[189,190] right-parenthesis[190,191] semicolon[191,192] ident[192,199] colon[199,200] dimension[200,207|200,203|203,207]number right-curly-bracket[207,208] whitespace[208,209] at-keyword[209,218|210,218] whitespace[218,219] left-parenthesis[219,220] ident[220,226] colon[226,227] dimension[227,234|227,230|230,234]number right-parenthesis[234,235] left-curly-bracket[235,236] ident[236,237] left-curly-bracket[237,238] ident[238,244] colon[244,245] dimension[245,251|245,247|247,251]number right-curly-bracket[251,252] right-curly-bracket[252,253] whitespace[253,254] end=254
```

## parses: tree

```
Stylesheet[0,254]
  rules[0]: QualifiedRule[0,75] block[1,75]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,74] name="transform" name[2,11] value[12,74]
      value[0]: Function[12,27] name="rotate" name[12,18]
        value: Dimension[19,26] name="turn" value=0.25 name[22,26] value[19,22]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Function[28,43] name="rotate" name[28,34]
        value: Dimension[35,42] name="grad" value=100 integer name[38,42] value[35,38]
      value[3]: Whitespace[43,44] value=" "
      value[4]: Function[44,59] name="rotate" name[44,50]
        value: Dimension[51,58] name="TURN" value=1.5 name[54,58] value[51,54]
      value[5]: Whitespace[59,60] value=" "
      value[6]: Function[60,74] name="skewX" name[60,65]
        value: Dimension[66,73] name="turn" value=-0.1 name[69,73] value[66,69]
  rules[1]: QualifiedRule[76,153] block[77,153]
    prelude: Ident[76,77] value="b"
    declarations: Declaration[78,152] name="transform" name[78,87] value[88,152]
      value[0]: Function[88,102] name="rotate" name[88,94]
        value: Dimension[95,101] name="grad" value=33 integer name[97,101] value[95,97]
      value[1]: Whitespace[102,103] value=" "
      value[2]: Function[103,115] name="rotate" name[103,109]
        value: Dimension[110,114] name="rad" value=1 integer name[111,114] value[110,111]
      value[3]: Whitespace[115,116] value=" "
      value[4]: Function[116,129] name="rotate" name[116,122]
        value: Dimension[123,128] name="turn" value=1 integer name[124,128] value[123,124]
      value[5]: Whitespace[129,130] value=" "
      value[6]: Function[130,152] name="rotate" name[130,136]
        value: Dimension[137,151] name="turn" value=0.123456789 name[147,151] value[137,147]
  rules[2]: QualifiedRule[154,208] block[155,208]
    prelude: Ident[154,155] value="c"
    declarations[0]: Declaration[156,191] name="transform" name[156,165] value[166,191]
      value: Function[166,191] name="rotate" name[166,172]
        value: Function[173,190] name="calc" name[173,177]
          value[0]: Dimension[178,185] name="turn" value=0.25 name[181,185] value[178,181]
          value[1]: Whitespace[185,186] value=" "
          value[2]: Delim[186,187] value="*"
          value[3]: Whitespace[187,188] value=" "
          value[4]: Number[188,189] value=2 integer value[188,189]
    declarations[1]: Declaration[192,207] name="--angle" name[192,199] value[200,207]
      value: Dimension[200,207] name="turn" value=0.25 name[203,207] value[200,203]
  rules[3]: AtRule[209,253] name="supports" name[210,218] block[235,253]
    prelude[0]: Whitespace[218,219] value=" "
    prelude[1]: SimpleBlock[219,235] value="("
      value[0]: Ident[220,226] value="rotate"
      value[1]: Colon[226,227] value=":"
      value[2]: Dimension[227,234] name="turn" value=0.25 name[230,234] value[227,230]
    rules: QualifiedRule[236,252] block[237,252]
      prelude: Ident[236,237] value="d"
      declarations: Declaration[238,251] name="rotate" name[238,244] value[245,251]
        value: Dimension[245,251] name="turn" value=0.5 name[247,251] value[245,247]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(0.25turn) rotate(100grad) rotate(1.5turn) skewX(-0.1turn);
}
b {
  transform: rotate(33grad) rotate(1rad) rotate(1turn) rotate(0.123456789turn);
}
c {
  transform: rotate(calc(0.25turn * 2));
  --angle: .25turn;
}
@supports (rotate: 0.25turn) {
  d {
    rotate: 0.5turn;
  }
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(90deg)rotate(90deg)rotate(540deg)skew(-36deg)}b{transform:rotate(33grad)rotate(1rad)rotate(1turn)rotate(.123456789turn)}c{--angle:.25turn;transform:rotate(.5turn)}@supports(rotate:.25turn){d{rotate:.5turn}}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate(.25turn) rotate(100grad) rotate(1.5TURN) skewX(-.1turn)}
b{transform:rotate(33grad) rotate(1rad) rotate(1turn) rotate(.123456789turn)}
c{transform:rotate(calc(.25turn * 2));--angle:.25turn}
@supports (rotate:.25turn){d{rotate:.5turn}}

```
