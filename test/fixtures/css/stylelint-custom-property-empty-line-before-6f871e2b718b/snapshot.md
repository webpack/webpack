## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,34] ident[34,48] colon[48,49] whitespace[49,50] ident[50,55] semicolon[55,56] whitespace[56,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,28] name="--custom-prop" name[8,21] value[23,28]
      value: Ident[23,28] value="value"
    declarations[1]: Declaration[34,55] name="--custom-prop2" name[34,48] value[50,55]
      value: Ident[50,55] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;

  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
"a {\r\n\r\n --custom-prop: value;\r\n\r\n --custom-prop2: value;\r\n}"
```
