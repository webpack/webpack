## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,18] function[18,24|18,23] number[24,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="transform" name[4,13] value[18,26]
      value: Function[18,26] name="scale" name[18,23]
        value: Number[24,25] value=1 integer value[24,25]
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
a { transform:    scale(1); }
```
