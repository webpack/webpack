## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,13] delim[13,14] ident[14,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,31] ident[31,36] colon[36,37] whitespace[37,38] dimension[38,43|38,41|41,43]integer semicolon[43,44] whitespace[44,53] at-keyword[53,59|54,59] whitespace[59,60] left-parenthesis[60,61] ident[61,70] colon[70,71] whitespace[71,72] dimension[72,77|72,75|75,77]integer right-parenthesis[77,78] whitespace[78,79] left-curly-bracket[79,80] whitespace[80,93] ident[93,98] colon[98,99] whitespace[99,100] ident[100,104] semicolon[104,105] whitespace[105,114] right-curly-bracket[114,115] whitespace[115,124] ident[124,128] delim[128,129] ident[129,136] whitespace[136,137] delim[137,138] whitespace[138,139] left-curly-bracket[139,140] whitespace[140,153] ident[153,158] colon[158,159] whitespace[159,160] ident[160,165] semicolon[165,166] whitespace[166,175] right-curly-bracket[175,176] whitespace[176,181] right-curly-bracket[181,182] whitespace[182,187] ident[187,190] whitespace[190,191] left-curly-bracket[191,192] whitespace[192,201] ident[201,208] colon[208,209] whitespace[209,210] ident[210,215] semicolon[215,216] whitespace[216,221] right-curly-bracket[221,222] whitespace[222,223] right-curly-bracket[223,224] whitespace[224,225] end=225
```

## parses: tree

```
Stylesheet[0,225]
  rules: QualifiedRule[0,224] block[7,224]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="phone"
    prelude[2]: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[13,182] block[21,182]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Ident[14,20] value="_title"
      prelude[2]: Whitespace[20,21] value=" "
      declarations: Declaration[31,43] name="width" name[31,36] value[38,43]
        value: Dimension[38,43] name="px" value=500 integer name[41,43] value[38,41]
      rules[0]: AtRule[53,115] name="media" name[54,59] block[79,115]
        prelude[0]: Whitespace[59,60] value=" "
        prelude[1]: SimpleBlock[60,78] value="("
          value[0]: Ident[61,70] value="max-width"
          value[1]: Colon[70,71] value=":"
          value[2]: Whitespace[71,72] value=" "
          value[3]: Dimension[72,77] name="px" value=500 integer name[75,77] value[72,75]
        prelude[2]: Whitespace[78,79] value=" "
        declarations: Declaration[93,104] name="width" name[93,98] value[100,104]
          value: Ident[100,104] value="auto"
      rules[1]: QualifiedRule[124,176] block[139,176]
        prelude[0]: Ident[124,128] value="body"
        prelude[1]: Delim[128,129] value="."
        prelude[2]: Ident[129,136] value="is_dark"
        prelude[3]: Whitespace[136,137] value=" "
        prelude[4]: Delim[137,138] value="&"
        prelude[5]: Whitespace[138,139] value=" "
        declarations: Declaration[153,165] name="color" name[153,158] value[160,165]
          value: Ident[160,165] value="white"
    rules[1]: QualifiedRule[187,222] block[191,222]
      prelude[0]: Ident[187,190] value="img"
      prelude[1]: Whitespace[190,191] value=" "
      declarations: Declaration[201,215] name="display" name[201,208] value[210,215]
        value: Ident[210,215] value="block"
```

## prints {"mode":"beautify"}: code

```
.phone {
  &_title {
    width: 500px;
    @media (max-width: 500px) {
      width: auto;
    }
    body.is_dark & {
      color: white;
    }
  }
  img {
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
.phone{&_title{width:500px;@media (width<=500px){width:auto}body.is_dark &{color:#fff}}img{display:block}}
```

## prints {"mode":"copy"}: code

```
.phone {
    &_title {
        width: 500px;
        @media (max-width: 500px) {
            width: auto;
        }
        body.is_dark & {
            color: white;
        }
    }
    img {
        display: block;
    }
}

```
