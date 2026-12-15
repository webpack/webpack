## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] at-keyword[25,30|26,30] whitespace[30,31] ident[31,32] left-curly-bracket[32,33] at-keyword[33,39|34,39] whitespace[39,40] ident[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] at-keyword[43,49|44,49] whitespace[49,50] ident[50,51] left-curly-bracket[51,52] at-keyword[52,58|53,58] whitespace[58,59] ident[59,60] comma[60,61] left-curly-bracket[61,62] right-curly-bracket[62,63] at-keyword[63,68|64,68] whitespace[68,69] ident[69,70] left-curly-bracket[70,71] at-keyword[71,77|72,77] whitespace[77,78] ident[78,79] left-curly-bracket[79,80] right-curly-bracket[80,81] at-keyword[81,87|82,87] whitespace[87,88] ident[88,89] left-curly-bracket[89,90] at-keyword[90,96|91,96] whitespace[96,97] ident[97,98] comma[98,99] left-curly-bracket[99,100] right-curly-bracket[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: AtRule[0,102] name="supports" name[1,9] block[24,102]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: AtRule[25,102] name="laye" name[26,30] block[32,102]
      prelude[0]: Whitespace[30,31] value=" "
      prelude[1]: Ident[31,32] value="x"
      rules[0]: AtRule[33,43] name="layer" name[34,39] block[41,43]
        prelude[0]: Whitespace[39,40] value=" "
        prelude[1]: Ident[40,41] value="x"
      rules[1]: AtRule[43,102] name="layer" name[44,49] block[51,102]
        prelude[0]: Whitespace[49,50] value=" "
        prelude[1]: Ident[50,51] value="x"
        rules[0]: AtRule[52,63] name="layer" name[53,58] block[61,63]
          prelude[0]: Whitespace[58,59] value=" "
          prelude[1]: Ident[59,60] value="x"
          prelude[2]: Comma[60,61] value=","
        rules[1]: AtRule[63,102] name="laye" name[64,68] block[70,102]
          prelude[0]: Whitespace[68,69] value=" "
          prelude[1]: Ident[69,70] value="x"
          rules[0]: AtRule[71,81] name="layer" name[72,77] block[79,81]
            prelude[0]: Whitespace[77,78] value=" "
            prelude[1]: Ident[78,79] value="x"
          rules[1]: AtRule[81,102] name="layer" name[82,87] block[89,102]
            prelude[0]: Whitespace[87,88] value=" "
            prelude[1]: Ident[88,89] value="x"
            rules: AtRule[90,101] name="layer" name[91,96] block[99,101]
              prelude[0]: Whitespace[96,97] value=" "
              prelude[1]: Ident[97,98] value="x"
              prelude[2]: Comma[98,99] value=","
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  @laye x {
    @layer x {
    }
    @layer x {
      @layer x, {
      }
      @laye x {
        @layer x {
        }
        @layer x {
          @layer x, {
          }
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){@laye x{@layer x{@layer x,{}@laye x{@layer x{@layer x,{}}}}}}
```

## prints {"environment":{"browsers":["chrome 40"]},"mode":"minify"}: code

```
@supports(display:grid){@laye x{@layer x{@layer x,{}@laye x{@layer x{@layer x,{}}}}}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){@laye x{@layer x{}@layer x{@layer x,{}@laye x{@layer x{}@layer x{@layer x,{}}
```
