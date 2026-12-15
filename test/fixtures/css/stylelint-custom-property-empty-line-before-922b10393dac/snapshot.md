## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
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
"a {\r\n --custom-prop: value;\r\n}"
```
