## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] at-keyword[29,35|30,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,55] colon[55,56] whitespace[56,57] ident[57,63] semicolon[63,64] whitespace[64,65] delim[65,66] ident[66,69] whitespace[69,70] left-curly-bracket[70,71] whitespace[71,72] ident[72,89] colon[89,90] whitespace[90,91] ident[91,96] semicolon[96,97] whitespace[97,98] ident[98,115] colon[115,116] whitespace[116,117] ident[117,122] semicolon[122,123] whitespace[123,124] right-curly-bracket[124,125] whitespace[125,126] right-curly-bracket[126,127] whitespace[127,128] right-curly-bracket[128,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules: QualifiedRule[0,129] block[2,129]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="--custom-property" name[4,21] value[23,27]
      value: Ident[23,27] value="pink"
    rules: AtRule[29,127] name="media" name[30,35] block[36,127]
      prelude: Whitespace[35,36] value=" "
      declarations: Declaration[38,63] name="--custom-property" name[38,55] value[57,63]
        value: Ident[57,63] value="orange"
      rules: QualifiedRule[65,125] block[70,125]
        prelude[0]: Delim[65,66] value="."
        prelude[1]: Ident[66,69] value="foo"
        prelude[2]: Whitespace[69,70] value=" "
        declarations[0]: Declaration[72,96] name="--custom-property" name[72,89] value[91,96]
          value: Ident[91,96] value="black"
        declarations[1]: Declaration[98,122] name="--custom-property" name[98,115] value[117,122]
          value: Ident[117,122] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: pink;
  @media {
    --custom-property: orange;
    .foo {
      --custom-property: black;
      --custom-property: white;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:pink;@media{--custom-property:orange;.foo{--custom-property:white}}}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: pink; @media { --custom-property: orange; .foo { --custom-property: black; --custom-property: white; } } }
```
