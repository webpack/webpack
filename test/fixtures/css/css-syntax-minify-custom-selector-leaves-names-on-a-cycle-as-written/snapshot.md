## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] colon[22,23] ident[23,26] semicolon[26,27] at-keyword[27,43|28,43] whitespace[43,44] colon[44,45] ident[45,48] whitespace[48,49] colon[49,50] ident[50,53] semicolon[53,54] colon[54,55] ident[55,58] left-curly-bracket[58,59] ident[59,64] colon[64,65] ident[65,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,26] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--a"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Colon[22,23] value=":"
    prelude[5]: Ident[23,26] value="--b"
  rules[1]: AtRule[27,53] name="custom-selector" name[28,43]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Colon[44,45] value=":"
    prelude[2]: Ident[45,48] value="--b"
    prelude[3]: Whitespace[48,49] value=" "
    prelude[4]: Colon[49,50] value=":"
    prelude[5]: Ident[50,53] value="--a"
  rules[2]: QualifiedRule[54,69] block[58,69]
    prelude[0]: Colon[54,55] value=":"
    prelude[1]: Ident[55,58] value="--a"
    declarations: Declaration[59,68] name="color" name[59,64] value[65,68]
      value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--a :--b;
@custom-selector :--b :--a;
:--a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--a :--b;@custom-selector :--b :--a;:--a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:--a{color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--a :--b;@custom-selector :--b :--a;:--a{color:red}
```
