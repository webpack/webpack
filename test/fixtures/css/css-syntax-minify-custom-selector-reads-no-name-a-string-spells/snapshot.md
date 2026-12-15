## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,23] whitespace[23,24] ident[24,26] semicolon[26,27] at-keyword[27,43|28,43] whitespace[43,44] colon[44,45] ident[45,50] whitespace[50,51] left-square-bracket[51,52] ident[52,58] delim[58,59] string[59,69|60,68] right-square-bracket[69,70] comma[70,71] left-square-bracket[71,72] ident[72,78] delim[78,79] string[79,91|80,90] right-square-bracket[91,92] semicolon[92,93] colon[93,94] ident[94,99] left-curly-bracket[99,100] ident[100,105] colon[105,106] ident[106,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules[0]: AtRule[0,26] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,23] value="--bar"
    prelude[3]: Whitespace[23,24] value=" "
    prelude[4]: Ident[24,26] value="h1"
  rules[1]: AtRule[27,92] name="custom-selector" name[28,43]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Colon[44,45] value=":"
    prelude[2]: Ident[45,50] value="--foo"
    prelude[3]: Whitespace[50,51] value=" "
    prelude[4]: SimpleBlock[51,70] value="["
      value[0]: Ident[52,58] value="data-x"
      value[1]: Delim[58,59] value="="
      value[2]: String[59,69] value=":--bar x" value[60,68]
    prelude[5]: Comma[70,71] value=","
    prelude[6]: SimpleBlock[71,92] value="["
      value[0]: Ident[72,78] value="data-y"
      value[1]: Delim[78,79] value="="
      value[2]: String[79,91] value="a' :--bar" value[80,90]
  rules[2]: QualifiedRule[93,110] block[99,110]
    prelude[0]: Colon[93,94] value=":"
    prelude[1]: Ident[94,99] value="--foo"
    declarations: Declaration[100,109] name="color" name[100,105] value[106,109]
      value: Ident[106,109] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--bar h1;
@custom-selector :--foo [data-x=":--bar x"], [data-y="a' :--bar"];
:--foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--bar h1;@custom-selector :--foo [data-x=":--bar x"],[data-y="a' :--bar"];:--foo{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is([data-x=":--bar x"],[data-y="a' :--bar"]){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--bar h1;@custom-selector :--foo [data-x=":--bar x"],[data-y='a\' :--bar'];:--foo{color:red}
```
