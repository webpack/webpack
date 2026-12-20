## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] ident[26,43] colon[43,44] whitespace[44,45] number[45,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="--custom-property" name[4,21] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
    declarations[1]: Declaration[26,46] name="--custom-property" name[26,43] value[45,46]
      value: Number[45,46] value=1 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: 0;
  --custom-property: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:1}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: 0; --custom-property: 1; }
```
