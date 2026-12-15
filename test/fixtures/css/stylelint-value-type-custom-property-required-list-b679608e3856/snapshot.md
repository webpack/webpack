## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] number[21,24]number right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="transform" name[4,13] value[15,25]
      value: Function[15,25] name="scale" name[15,20]
        value: Number[21,24] value=1.5 value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1.5);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1.5)}
```

## prints {"mode":"copy"}: code

```
a { transform: scale(1.5); }
```
