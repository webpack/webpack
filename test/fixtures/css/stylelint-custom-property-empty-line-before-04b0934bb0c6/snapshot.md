## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] ident[20,25] semicolon[25,26] whitespace[26,29] ident[29,43] colon[43,44] whitespace[44,45] ident[45,50] semicolon[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,25] name="--custom-prop" name[6,19] value[20,25]
      value: Ident[20,25] value="value"
    declarations[1]: Declaration[29,50] name="--custom-prop2" name[29,43] value[45,50]
      value: Ident[45,50] value="value"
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
a {

 --custom-prop:value;

 --custom-prop2: value;}
```
