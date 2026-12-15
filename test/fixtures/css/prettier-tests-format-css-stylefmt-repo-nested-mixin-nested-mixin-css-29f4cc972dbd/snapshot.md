## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,12|7,11] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,18] delim[18,19] ident[19,25] colon[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,39] at-keyword[39,44|40,44] whitespace[44,45] delim[45,46] ident[46,49] whitespace[49,50] ident[50,52] whitespace[52,53] delim[53,54] ident[54,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,67] ident[67,72] colon[72,73] whitespace[73,74] delim[74,75] ident[75,78] semicolon[78,79] whitespace[79,84] at-keyword[84,88|85,88] whitespace[88,89] delim[89,90] ident[90,91] whitespace[91,92] ident[92,96] whitespace[96,97] number[97,98]integer whitespace[98,99] ident[99,106] whitespace[106,107] number[107,109]integer whitespace[109,110] left-curly-bracket[110,111] whitespace[111,117] ident[117,127] colon[127,128] whitespace[128,129] delim[129,130] ident[130,131] semicolon[131,132] whitespace[132,137] right-curly-bracket[137,138] whitespace[138,141] right-curly-bracket[141,142] whitespace[142,145] at-keyword[145,149|146,149] whitespace[149,150] delim[150,151] ident[151,152] whitespace[152,153] ident[153,157] whitespace[157,158] number[158,159]integer whitespace[159,160] ident[160,167] whitespace[167,168] number[168,170]integer whitespace[170,171] left-curly-bracket[171,172] whitespace[172,177] ident[177,182] colon[182,183] whitespace[183,184] delim[184,185] ident[185,186] semicolon[186,187] whitespace[187,190] right-curly-bracket[190,191] whitespace[191,192] right-curly-bracket[192,193] whitespace[193,194] end=194
```

## parses: tree

```
Stylesheet[0,194]
  rules: AtRule[0,193] name="mixin" name[1,6] block[14,193]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,13] name="test" name[7,11]
    prelude[2]: Whitespace[13,14] value=" "
    rules[0]: AtRule[39,142] name="each" name[40,44] block[61,142]
      prelude[0]: Whitespace[44,45] value=" "
      prelude[1]: Delim[45,46] value="$"
      prelude[2]: Ident[46,49] value="val"
      prelude[3]: Whitespace[49,50] value=" "
      prelude[4]: Ident[50,52] value="in"
      prelude[5]: Whitespace[52,53] value=" "
      prelude[6]: Delim[53,54] value="$"
      prelude[7]: Ident[54,60] value="values"
      prelude[8]: Whitespace[60,61] value=" "
      declarations: Declaration[67,78] name="color" name[67,72] value[74,78]
        value[0]: Delim[74,75] value="$"
        value[1]: Ident[75,78] value="val"
      rules: AtRule[84,138] name="for" name[85,88] block[110,138]
        prelude[0]: Whitespace[88,89] value=" "
        prelude[1]: Delim[89,90] value="$"
        prelude[2]: Ident[90,91] value="i"
        prelude[3]: Whitespace[91,92] value=" "
        prelude[4]: Ident[92,96] value="from"
        prelude[5]: Whitespace[96,97] value=" "
        prelude[6]: Number[97,98] value=2 integer value[97,98]
        prelude[7]: Whitespace[98,99] value=" "
        prelude[8]: Ident[99,106] value="through"
        prelude[9]: Whitespace[106,107] value=" "
        prelude[10]: Number[107,109] value=10 integer value[107,109]
        prelude[11]: Whitespace[109,110] value=" "
        declarations: Declaration[117,131] name="background" name[117,127] value[129,131]
          value[0]: Delim[129,130] value="$"
          value[1]: Ident[130,131] value="i"
    rules[1]: AtRule[145,191] name="for" name[146,149] block[171,191]
      prelude[0]: Whitespace[149,150] value=" "
      prelude[1]: Delim[150,151] value="$"
      prelude[2]: Ident[151,152] value="i"
      prelude[3]: Whitespace[152,153] value=" "
      prelude[4]: Ident[153,157] value="from"
      prelude[5]: Whitespace[157,158] value=" "
      prelude[6]: Number[158,159] value=2 integer value[158,159]
      prelude[7]: Whitespace[159,160] value=" "
      prelude[8]: Ident[160,167] value="through"
      prelude[9]: Whitespace[167,168] value=" "
      prelude[10]: Number[168,170] value=10 integer value[168,170]
      prelude[11]: Whitespace[170,171] value=" "
      declarations: Declaration[177,186] name="color" name[177,182] value[184,186]
        value[0]: Delim[184,185] value="$"
        value[1]: Ident[185,186] value="i"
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
}

```

## prints {"mode":"minify"}: code

```
@mixin test(){$values: blue red;@each $val in $values{color:$val;@for $i from 2 through 10{background:$i}}@for $i from 2 through 10{color:$i}}
```

## prints {"mode":"copy"}: code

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
}

```
