## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] colon[22,23] ident[23,26] whitespace[26,27] delim[27,28] ident[28,29] semicolon[29,30] at-keyword[30,46|31,46] whitespace[46,47] colon[47,48] ident[48,51] whitespace[51,52] ident[52,54] comma[54,55] ident[55,57] semicolon[57,58] colon[58,59] ident[59,62] left-curly-bracket[62,63] ident[63,68] colon[68,69] ident[69,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: AtRule[0,29] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--b"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Colon[22,23] value=":"
    prelude[5]: Ident[23,26] value="--a"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: Delim[27,28] value="."
    prelude[8]: Ident[28,29] value="x"
  rules[1]: AtRule[30,57] name="custom-selector" name[31,46]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Colon[47,48] value=":"
    prelude[2]: Ident[48,51] value="--a"
    prelude[3]: Whitespace[51,52] value=" "
    prelude[4]: Ident[52,54] value="h1"
    prelude[5]: Comma[54,55] value=","
    prelude[6]: Ident[55,57] value="h2"
  rules[2]: QualifiedRule[58,73] block[62,73]
    prelude[0]: Colon[58,59] value=":"
    prelude[1]: Ident[59,62] value="--b"
    declarations: Declaration[63,72] name="color" name[63,68] value[69,72]
      value: Ident[69,72] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--b :--a .x;
@custom-selector :--a h1, h2;
:--b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--b :--a .x;@custom-selector :--a h1,h2;:--b{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(:is(h1,h2) .x){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--b :--a .x;@custom-selector :--a h1,h2;:--b{color:red}
```
