## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] comma[24,25] ident[25,27] semicolon[27,28] at-keyword[28,44|29,44] whitespace[44,45] colon[45,46] ident[46,49] whitespace[49,50] colon[50,51] ident[51,54] whitespace[54,55] delim[55,56] ident[56,57] comma[57,58] colon[58,59] ident[59,62] colon[62,63] ident[63,68] semicolon[68,69] colon[69,70] ident[70,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] ident[80,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: AtRule[0,27] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--a"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
    prelude[5]: Comma[24,25] value=","
    prelude[6]: Ident[25,27] value="h2"
  rules[1]: AtRule[28,68] name="custom-selector" name[29,44]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Colon[45,46] value=":"
    prelude[2]: Ident[46,49] value="--b"
    prelude[3]: Whitespace[49,50] value=" "
    prelude[4]: Colon[50,51] value=":"
    prelude[5]: Ident[51,54] value="--a"
    prelude[6]: Whitespace[54,55] value=" "
    prelude[7]: Delim[55,56] value="."
    prelude[8]: Ident[56,57] value="x"
    prelude[9]: Comma[57,58] value=","
    prelude[10]: Colon[58,59] value=":"
    prelude[11]: Ident[59,62] value="--a"
    prelude[12]: Colon[62,63] value=":"
    prelude[13]: Ident[63,68] value="hover"
  rules[2]: QualifiedRule[69,84] block[73,84]
    prelude[0]: Colon[69,70] value=":"
    prelude[1]: Ident[70,73] value="--b"
    declarations: Declaration[74,83] name="color" name[74,79] value[80,83]
      value: Ident[80,83] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--a h1, h2;
@custom-selector :--b :--a .x, :--a:hover;
:--b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--a h1,h2;@custom-selector :--b :--a .x,:--a:hover;:--b{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(:is(h1,h2) .x,:is(h1,h2):hover){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--a h1,h2;@custom-selector :--b :--a .x,:--a:hover;:--b{color:red}
```
