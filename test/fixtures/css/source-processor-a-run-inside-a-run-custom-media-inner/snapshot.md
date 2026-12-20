## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,21] whitespace[21,22] left-parenthesis[22,23] ident[23,32] colon[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] at-keyword[40,46|41,46] whitespace[46,47] left-parenthesis[47,48] ident[48,55] right-parenthesis[55,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,59] ident[59,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,66] whitespace[66,67] colon[67,68] whitespace[68,69] dimension[69,72|69,70|70,72]integer whitespace[72,73] right-curly-bracket[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules[0]: AtRule[0,38] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,21] value="--other"
    prelude[2]: Whitespace[21,22] value=" "
    prelude[3]: SimpleBlock[22,38] value="("
      value[0]: Ident[23,32] value="min-width"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
  rules[1]: AtRule[40,76] name="media" name[41,46] block[57,76]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: SimpleBlock[47,56] value="("
      value: Ident[48,55] value="--other"
    prelude[2]: Whitespace[56,57] value=" "
    rules: QualifiedRule[59,74] block[61,74]
      prelude[0]: Ident[59,60] value="b"
      prelude[1]: Whitespace[60,61] value=" "
      declarations: Declaration[63,73] name="top" name[63,66] value[69,72]
        value: Dimension[69,72] name="px" value=0 integer name[70,72] value[69,70]
```

## prints {"mode":"beautify"}: code

```
@custom-media --other (min-width: 1px);
@media (--other) {
  b {
    top: 0px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --other (width>=1px);@media (--other){b{top:0}}
```

## prints {"mode":"copy"}: code

```
@custom-media --other (min-width: 1px);
@media (--other) { b { top : 0px } }
```
