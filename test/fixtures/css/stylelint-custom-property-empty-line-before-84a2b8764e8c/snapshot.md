## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,28] comment[28,41|30,39|28,30]/* whitespace[41,43] ident[43,57] colon[57,58] whitespace[58,59] ident[59,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
    declarations[1]: Declaration[43,64] name="--custom-prop2" name[43,57] value[59,64]
      value: Ident[59,64] value="value"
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

 --custom-prop: value; /* comment */
 --custom-prop2: value;
}
```
