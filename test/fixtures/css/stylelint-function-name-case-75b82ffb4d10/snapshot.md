## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,26|15,25] number[26,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="transform" name[4,13] value[15,28]
      value: Function[15,28] name="TranslateX" name[15,25]
        value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateX(0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(0)}
```

## prints {"mode":"copy"}: code

```
a { transform: TranslateX(0); }
```
