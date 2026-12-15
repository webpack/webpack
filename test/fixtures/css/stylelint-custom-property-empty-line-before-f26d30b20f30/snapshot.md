## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="--custom-prop" name[4,17] value[19,24]
      value: Ident[19,24] value="value"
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
a { --custom-prop: value;
}
```
