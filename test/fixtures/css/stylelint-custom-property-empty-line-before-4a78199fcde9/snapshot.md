## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,30] ident[30,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[5,25] name="--custom-prop" name[5,18] value[20,25]
      value: Ident[20,25] value="value"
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
"a{\n\n --custom-prop: value;\n\r\n --custom-prop2: value;}"
```
