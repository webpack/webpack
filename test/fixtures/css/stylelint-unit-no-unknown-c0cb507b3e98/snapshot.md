## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] dimension[22,30|22,26|26,30]number right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="transform" name[4,13] value[15,31]
      value: Function[15,31] name="rotate" name[15,21]
        value: Dimension[22,30] name="turn" value=0.25 name[26,30] value[22,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(0.25turn);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(90deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(0.25turn); }
```
