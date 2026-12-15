## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,30] ident[30,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] whitespace[52,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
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
"a {\r\n --custom-prop: value;\r\n --custom-prop2: value;\r\n}"
```
