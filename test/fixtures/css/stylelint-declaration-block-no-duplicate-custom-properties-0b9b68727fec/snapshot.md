## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,39] ident[39,56] colon[56,57] whitespace[57,58] number[58,59]integer whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="--custom-property" name[4,21] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
    declarations[1]: Declaration[26,37] name="color" name[26,31] value[33,37]
      value: Ident[33,37] value="pink"
    declarations[2]: Declaration[39,60] name="--cUstOm-prOpErtY" name[39,56] value[58,59]
      value: Number[58,59] value=1 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: 1;
  color: pink;
  --cUstOm-prOpErtY: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:1;color:pink;--cUstOm-prOpErtY:1}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: 1; color: pink; --cUstOm-prOpErtY: 1 }
```
