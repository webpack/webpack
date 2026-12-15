## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] ident[19,24] semicolon[24,25] whitespace[25,31] ident[31,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,24] name="--custom-prop" name[5,18] value[19,24]
      value: Ident[19,24] value="value"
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
"a {\n --custom-prop:value; \r\n\r\n --custom-prop2: value;}"
```
