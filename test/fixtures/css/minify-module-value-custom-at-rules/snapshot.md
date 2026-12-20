## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-parenthesis[24,25] ident[25,28] right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] colon[51,52] ident[52,55] whitespace[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] whitespace[68,69] at-keyword[69,82|70,82] whitespace[82,83] ident[83,86] whitespace[86,87] left-parenthesis[87,88] ident[88,97] colon[97,98] whitespace[98,99] dimension[99,102|99,100|100,102]integer right-parenthesis[102,103] semicolon[103,104] whitespace[104,105] at-keyword[105,121|106,121] whitespace[121,122] colon[122,123] ident[123,126] whitespace[126,127] ident[127,129] comma[129,130] whitespace[130,131] ident[131,133] semicolon[133,134] whitespace[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules[0]: AtRule[0,15] name="value" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="Foo"
    prelude[2]: Colon[10,11] value=":"
    prelude[3]: Whitespace[11,12] value=" "
    prelude[4]: Ident[12,15] value="red"
  rules[1]: AtRule[17,50] name="media" name[18,23] block[30,50]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: SimpleBlock[24,29] value="("
      value: Ident[25,28] value="--n"
    prelude[2]: Whitespace[29,30] value=" "
    rules: QualifiedRule[32,48] block[34,48]
      prelude[0]: Ident[32,33] value="a"
      prelude[1]: Whitespace[33,34] value=" "
      declarations: Declaration[36,47] name="color" name[36,41] value[43,46]
        value: Ident[43,46] value="Foo"
  rules[2]: QualifiedRule[51,68] block[57,68]
    prelude[0]: Colon[51,52] value=":"
    prelude[1]: Ident[52,55] value="--h"
    prelude[2]: Whitespace[55,56] value=" "
    prelude[3]: Ident[56,57] value="b"
    declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
      value: Ident[64,67] value="Foo"
  rules[3]: AtRule[69,103] name="custom-media" name[70,82]
    prelude[0]: Whitespace[82,83] value=" "
    prelude[1]: Ident[83,86] value="--n"
    prelude[2]: Whitespace[86,87] value=" "
    prelude[3]: SimpleBlock[87,103] value="("
      value[0]: Ident[88,97] value="min-width"
      value[1]: Colon[97,98] value=":"
      value[2]: Whitespace[98,99] value=" "
      value[3]: Dimension[99,102] name="px" value=1 integer name[100,102] value[99,100]
  rules[4]: AtRule[105,133] name="custom-selector" name[106,121]
    prelude[0]: Whitespace[121,122] value=" "
    prelude[1]: Colon[122,123] value=":"
    prelude[2]: Ident[123,126] value="--h"
    prelude[3]: Whitespace[126,127] value=" "
    prelude[4]: Ident[127,129] value="h1"
    prelude[5]: Comma[129,130] value=","
    prelude[6]: Whitespace[130,131] value=" "
    prelude[7]: Ident[131,133] value="h2"
```

## prints {"mode":"beautify"}: code

```
@value Foo: red;
@media (--n) {
  a {
    color: Foo;
  }
}
:--h b {
  color: Foo;
}
@custom-media --n (min-width: 1px);
@custom-selector :--h h1, h2;

```

## prints {"mode":"minify"}: code

```
@value Foo: red;@media (--n){a{color:Foo}}:--h b{color:Foo}@custom-media --n (width>=1px);@custom-selector :--h h1,h2;
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
@value Foo: red;@media (width>=1px){a{color:Foo}}:is(h1,h2) b{color:Foo}@custom-media --n (width>=1px);
```

## prints {"mode":"copy"}: code

```
@value Foo: red;
@media (--n) { a { color: Foo } }
:--h b{color:Foo}
@custom-media --n (min-width: 1px);
@custom-selector :--h h1, h2;

```
