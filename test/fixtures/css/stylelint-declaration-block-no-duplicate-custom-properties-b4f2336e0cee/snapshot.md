## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] ident[26,43] colon[43,44] whitespace[44,45] number[45,46]integer semicolon[46,47] whitespace[47,48] ident[48,53] colon[53,54] whitespace[54,55] ident[55,59] semicolon[59,60] whitespace[60,61] ident[61,78] colon[78,79] whitespace[79,80] number[80,81]integer semicolon[81,82] whitespace[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: QualifiedRule[0,84] block[2,84]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="--custom-property" name[4,21] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
    declarations[1]: Declaration[26,46] name="--cUstOm-prOpErtY" name[26,43] value[45,46]
      value: Number[45,46] value=1 integer value[45,46]
    declarations[2]: Declaration[48,59] name="color" name[48,53] value[55,59]
      value: Ident[55,59] value="pink"
    declarations[3]: Declaration[61,81] name="--cUstOm-prOpErtY" name[61,78] value[80,81]
      value: Number[80,81] value=1 integer value[80,81]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: 1;
  --cUstOm-prOpErtY: 1;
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
a { --custom-property: 1; --cUstOm-prOpErtY: 1; color: pink; --cUstOm-prOpErtY: 1; }
```
