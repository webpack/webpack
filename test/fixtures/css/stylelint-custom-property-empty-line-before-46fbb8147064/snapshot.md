## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] ident[26,40] colon[40,41] whitespace[41,42] ident[42,47] semicolon[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,24] name="--custom-prop" name[5,18] value[19,24]
      value: Ident[19,24] value="value"
    declarations[1]: Declaration[26,47] name="--custom-prop2" name[26,40] value[42,47]
      value: Ident[42,47] value="value"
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
