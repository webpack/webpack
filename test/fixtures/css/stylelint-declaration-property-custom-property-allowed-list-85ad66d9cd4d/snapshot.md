## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] ident[26,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="background-color" name[4,20] value[22,32]
      value: Function[22,32] name="var" name[22,25]
        value: Ident[26,31] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: var(--bar);
}

```

## prints {"mode":"minify"}: code

```
a{background-color:var(--bar)}
```

## prints {"mode":"copy"}: code

```
a { background-color: var(--bar); }
```
