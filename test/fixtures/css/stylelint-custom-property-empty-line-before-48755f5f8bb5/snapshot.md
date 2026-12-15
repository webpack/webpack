## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,31] ident[31,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[5,25] name="--custom-prop" name[5,18] value[20,25]
      value: Ident[20,25] value="value"
    declarations[1]: Declaration[31,52] name="--custom-prop2" name[31,45] value[47,52]
      value: Ident[47,52] value="value"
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
"a{\n\n --custom-prop: value;\r\n\r\n --custom-prop2: value;}"
```
