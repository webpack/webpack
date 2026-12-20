## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] colon[22,23] ident[23,26] whitespace[26,27] delim[27,28] ident[28,29] semicolon[29,30] colon[30,31] ident[31,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,29] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--a"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Colon[22,23] value=":"
    prelude[5]: Ident[23,26] value="--a"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: Delim[27,28] value="."
    prelude[8]: Ident[28,29] value="x"
  rules[1]: QualifiedRule[30,45] block[34,45]
    prelude[0]: Colon[30,31] value=":"
    prelude[1]: Ident[31,34] value="--a"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--a :--a .x;
:--a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--a :--a .x;:--a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:--a{color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--a :--a .x;:--a{color:red}
```
