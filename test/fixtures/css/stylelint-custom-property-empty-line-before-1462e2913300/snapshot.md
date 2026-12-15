## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,28] name="--custom-prop" name[8,21] value[23,28]
      value: Ident[23,28] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
"a {\r\n\r\n --custom-prop: value;\r\n}"
```
