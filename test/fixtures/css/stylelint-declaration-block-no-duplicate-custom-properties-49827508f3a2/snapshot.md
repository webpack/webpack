## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] at-keyword[29,35|30,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,55] colon[55,56] whitespace[56,57] ident[57,63] semicolon[63,64] whitespace[64,65] ident[65,82] colon[82,83] whitespace[83,84] ident[84,89] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] whitespace[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[2,94]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="--custom-property" name[4,21] value[23,27]
      value: Ident[23,27] value="pink"
    rules: AtRule[29,92] name="media" name[30,35] block[36,92]
      prelude: Whitespace[35,36] value=" "
      declarations[0]: Declaration[38,63] name="--custom-property" name[38,55] value[57,63]
        value: Ident[57,63] value="orange"
      declarations[1]: Declaration[65,89] name="--custom-property" name[65,82] value[84,89]
        value: Ident[84,89] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: pink;
  @media {
    --custom-property: orange;
    --custom-property: black;
  }
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:pink;@media{--custom-property:black}}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: pink; @media { --custom-property: orange; --custom-property: black; } }
```
