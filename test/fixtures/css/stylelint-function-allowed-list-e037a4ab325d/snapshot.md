## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] whitespace[13,14] colon[14,15] whitespace[15,16] function[16,22|16,21] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="transform" name[4,13] value[16,24]
      value: Function[16,24] name="scale" name[16,21]
        value: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { transform : scale(1); }
```
