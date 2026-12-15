## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,30] ident[30,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] whitespace[52,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,28] name="--custom-prop" name[8,21] value[23,28]
      value: Ident[23,28] value="value"
    declarations[1]: Declaration[30,51] name="--custom-prop2" name[30,44] value[46,51]
      value: Ident[46,51] value="value"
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
"a {\r\n\r\n --custom-prop: value; --custom-prop2: value;\r\n}"
```
