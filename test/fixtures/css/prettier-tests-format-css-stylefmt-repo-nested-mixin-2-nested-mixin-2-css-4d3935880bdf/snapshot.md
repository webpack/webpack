## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,12|7,11] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,18] delim[18,19] ident[19,25] colon[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] at-keyword[37,42|38,42] whitespace[42,43] delim[43,44] ident[44,47] whitespace[47,50] ident[50,52] whitespace[52,53] delim[53,54] ident[54,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,65] ident[65,70] whitespace[70,72] colon[72,73] whitespace[73,74] delim[74,75] ident[75,78] semicolon[78,79] whitespace[79,82] at-keyword[82,86|83,86] whitespace[86,87] delim[87,88] ident[88,89] whitespace[89,92] ident[92,96] whitespace[96,98] number[98,99]integer whitespace[99,102] ident[102,109] whitespace[109,113] number[113,115]integer whitespace[115,116] left-curly-bracket[116,117] whitespace[117,121] ident[121,131] colon[131,132] whitespace[132,133] delim[133,134] ident[134,135] semicolon[135,136] whitespace[136,139] right-curly-bracket[139,140] whitespace[140,141] right-curly-bracket[141,142] whitespace[142,143] at-keyword[143,147|144,147] whitespace[147,148] delim[148,149] ident[149,150] whitespace[150,151] ident[151,155] whitespace[155,158] number[158,159]integer whitespace[159,160] ident[160,167] whitespace[167,168] number[168,170]integer whitespace[170,171] left-curly-bracket[171,172] whitespace[172,175] ident[175,180] colon[180,181] whitespace[181,182] delim[182,183] ident[183,184] semicolon[184,185] whitespace[185,186] right-curly-bracket[186,187] whitespace[187,189] at-keyword[189,195|190,195] whitespace[195,196] delim[196,197] ident[197,198] whitespace[198,201] delim[201,202] whitespace[202,205] number[205,206]integer whitespace[206,207] left-curly-bracket[207,208] whitespace[208,211] ident[211,216] colon[216,217] whitespace[217,218] delim[218,219] ident[219,220] semicolon[220,221] whitespace[221,222] right-curly-bracket[222,223] whitespace[223,225] right-curly-bracket[225,226] whitespace[226,227] end=227
```

## parses: tree

```
Stylesheet[0,227]
  rules: AtRule[0,226] name="mixin" name[1,6] block[14,226]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,13] name="test" name[7,11]
    prelude[2]: Whitespace[13,14] value=" "
    rules[0]: AtRule[37,142] name="each" name[38,42] block[61,142]
      prelude[0]: Whitespace[42,43] value=" "
      prelude[1]: Delim[43,44] value="$"
      prelude[2]: Ident[44,47] value="val"
      prelude[3]: Whitespace[47,50] value="   "
      prelude[4]: Ident[50,52] value="in"
      prelude[5]: Whitespace[52,53] value=" "
      prelude[6]: Delim[53,54] value="$"
      prelude[7]: Ident[54,60] value="values"
      prelude[8]: Whitespace[60,61] value=" "
      declarations: Declaration[65,78] name="color" name[65,70] value[74,78]
        value[0]: Delim[74,75] value="$"
        value[1]: Ident[75,78] value="val"
      rules: AtRule[82,140] name="for" name[83,86] block[116,140]
        prelude[0]: Whitespace[86,87] value=" "
        prelude[1]: Delim[87,88] value="$"
        prelude[2]: Ident[88,89] value="i"
        prelude[3]: Whitespace[89,92] value="   "
        prelude[4]: Ident[92,96] value="from"
        prelude[5]: Whitespace[96,98] value="  "
        prelude[6]: Number[98,99] value=2 integer value[98,99]
        prelude[7]: Whitespace[99,102] value="   "
        prelude[8]: Ident[102,109] value="through"
        prelude[9]: Whitespace[109,113] value="    "
        prelude[10]: Number[113,115] value=10 integer value[113,115]
        prelude[11]: Whitespace[115,116] value=" "
        declarations: Declaration[121,135] name="background" name[121,131] value[133,135]
          value[0]: Delim[133,134] value="$"
          value[1]: Ident[134,135] value="i"
    rules[1]: AtRule[143,187] name="for" name[144,147] block[171,187]
      prelude[0]: Whitespace[147,148] value=" "
      prelude[1]: Delim[148,149] value="$"
      prelude[2]: Ident[149,150] value="i"
      prelude[3]: Whitespace[150,151] value=" "
      prelude[4]: Ident[151,155] value="from"
      prelude[5]: Whitespace[155,158] value="   "
      prelude[6]: Number[158,159] value=2 integer value[158,159]
      prelude[7]: Whitespace[159,160] value=" "
      prelude[8]: Ident[160,167] value="through"
      prelude[9]: Whitespace[167,168] value=" "
      prelude[10]: Number[168,170] value=10 integer value[168,170]
      prelude[11]: Whitespace[170,171] value=" "
      declarations: Declaration[175,184] name="color" name[175,180] value[182,184]
        value[0]: Delim[182,183] value="$"
        value[1]: Ident[183,184] value="i"
    rules[2]: AtRule[189,223] name="while" name[190,195] block[207,223]
      prelude[0]: Whitespace[195,196] value=" "
      prelude[1]: Delim[196,197] value="$"
      prelude[2]: Ident[197,198] value="k"
      prelude[3]: Whitespace[198,201] value="   "
      prelude[4]: Delim[201,202] value=">"
      prelude[5]: Whitespace[202,205] value="   "
      prelude[6]: Number[205,206] value=0 integer value[205,206]
      prelude[7]: Whitespace[206,207] value=" "
      declarations: Declaration[211,220] name="color" name[211,216] value[218,220]
        value[0]: Delim[218,219] value="$"
        value[1]: Ident[219,220] value="k"
```

## parses: errors

```
warning[35,36]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
@mixin test() {
  $values: blue red;
  @each $val in $values {
    color: $val;
    @for $i from 2 through 10 {
      background: $i;
    }
  }
  @for $i from 2 through 10 {
    color: $i;
  }
  @while $k > 0 {
    color: $k;
  }
}

```

## prints {"mode":"minify"}: code

```
@mixin test(){$values: blue red;@each $val in $values{color:$val;@for $i from 2 through 10{background:$i}}@for $i from 2 through 10{color:$i}@while $k > 0{color:$k}}
```

## prints {"mode":"copy"}: code

```
@mixin test() {
  $values: blue red;
@each $val   in $values {
  color  : $val;
  @for $i   from  2   through    10 {
   background: $i;
  }
}
@for $i from   2 through 10 {
  color: $i;
}
 @while $k   >   0 {
  color: $k;
}

}

```
