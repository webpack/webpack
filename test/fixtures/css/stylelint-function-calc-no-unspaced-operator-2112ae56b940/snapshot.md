## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] function[22,27|22,26] number[27,28]integer number[28,30]integer right-parenthesis[30,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="transform" name[4,13] value[15,32]
      value: Function[15,32] name="rotate" name[15,21]
        value: Function[22,31] name="acos" name[22,26]
          value[0]: Number[27,28] value=2 integer value[27,28]
          value[1]: Number[28,30] value=1 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(acos(2 +1));
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(acos(2 1))}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(acos(2+1)); }
```
