## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,32] ident[32,46] colon[46,47] whitespace[47,48] ident[48,53] semicolon[53,54] whitespace[54,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,28] name="--custom-prop" name[8,21] value[23,28]
      value: Ident[23,28] value="value"
    declarations[1]: Declaration[32,53] name="--custom-prop2" name[32,46] value[48,53]
      value: Ident[48,53] value="value"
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
"a {\r\n\r\n --custom-prop: value;\r\n --custom-prop2: value;\r\n}"
```
