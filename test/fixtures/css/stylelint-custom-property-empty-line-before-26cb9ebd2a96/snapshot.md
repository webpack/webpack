## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] comment[26,39|28,37|26,28]/* whitespace[39,42] ident[42,56] colon[56,57] whitespace[57,58] ident[58,63] semicolon[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,24] name="--custom-prop" name[5,18] value[19,24]
      value: Ident[19,24] value="value"
    declarations[1]: Declaration[42,63] name="--custom-prop2" name[42,56] value[58,63]
      value: Ident[58,63] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value; /* comment */

  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
a {
 --custom-prop:value; /* comment */

 --custom-prop2: value;}
```
