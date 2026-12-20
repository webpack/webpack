## tokenizes: tokens

```
delim[0,1] ident[1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] at-keyword[15,23|16,23] whitespace[23,24] function[24,32|24,31] ident[32,36] whitespace[36,37] dimension[37,41|37,38|38,41]integer whitespace[41,42] dimension[42,46|42,43|43,46]integer right-parenthesis[46,47] semicolon[47,48] ident[48,64] colon[64,65] whitespace[65,66] delim[66,67] ident[67,93] semicolon[93,94] whitespace[94,97] ident[97,102] colon[102,103] whitespace[103,104] delim[104,105] ident[105,120] semicolon[120,121] whitespace[121,124] delim[124,125] ident[125,149] delim[149,150] delim[150,151] whitespace[151,154] left-curly-bracket[154,155] ident[155,166] colon[166,167] whitespace[167,168] dimension[168,172|168,169|169,172]integer semicolon[172,173] whitespace[173,176] right-curly-bracket[176,177] ident[177,178] whitespace[178,179] left-curly-bracket[179,180] whitespace[180,185] ident[185,190] colon[190,191] whitespace[191,192] ident[192,199] semicolon[199,200] whitespace[200,203] right-curly-bracket[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,207] end=207
```

## parses: tree

```
Stylesheet[0,207]
  rules: QualifiedRule[0,206] block[11,206]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="card-meta"
    prelude[2]: Whitespace[10,11] value=" "
    rules[0]: AtRule[15,47] name="include" name[16,23]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: Function[24,47] name="padding" name[24,31]
        value[0]: Ident[32,36] value="null"
        value[1]: Whitespace[36,37] value=" "
        value[2]: Dimension[37,41] name="rem" value=1 integer name[38,41] value[37,38]
        value[3]: Whitespace[41,42] value=" "
        value[4]: Dimension[42,46] name="rem" value=1 integer name[43,46] value[42,43]
    rules[1]: QualifiedRule[124,177] block[154,177]
      prelude[0]: Delim[124,125] value="."
      prelude[1]: Ident[125,149] value="card-content--with-image"
      prelude[2]: Delim[149,150] value="+"
      prelude[3]: Delim[150,151] value="&"
      prelude[4]: Whitespace[151,154] value="\n  "
      declarations: Declaration[155,172] name="padding-top" name[155,166] value[168,172]
        value: Dimension[168,172] name="rem" value=1 integer name[169,172] value[168,169]
    rules[2]: QualifiedRule[177,204] block[179,204]
      prelude[0]: Ident[177,178] value="a"
      prelude[1]: Whitespace[178,179] value=" "
      declarations: Declaration[185,199] name="color" name[185,190] value[192,199]
        value: Ident[192,199] value="inherit"
    declarations[0]: Declaration[48,93] name="background-color" name[48,64] value[66,93]
      value[0]: Delim[66,67] value="$"
      value[1]: Ident[67,93] value="card-base-background-color"
    declarations[1]: Declaration[97,120] name="color" name[97,102] value[104,120]
      value[0]: Delim[104,105] value="$"
      value[1]: Ident[105,120] value="meta-font-color"
```

## prints {"mode":"beautify"}: code

```
.card-meta {
  @include padding(null 1rem 1rem);
  background-color: $card-base-background-color;
  color: $meta-font-color;
  .card-content--with-image + & {
    padding-top: 1rem;
  }
  a {
    color: inherit;
  }
}

```

## prints {"mode":"minify"}: code

```
.card-meta{@include padding(null 1rem 1rem);background-color:$card-base-background-color;color:$meta-font-color;.card-content--with-image+&{padding-top:1rem}a{color:inherit}}
```

## prints {"mode":"copy"}: code

```
.card-meta {
  @include padding(null 1rem 1rem);background-color: $card-base-background-color;
  color: $meta-font-color;
  .card-content--with-image+&
  {padding-top: 1rem;
  }a {
    color: inherit;
  }
}

```
