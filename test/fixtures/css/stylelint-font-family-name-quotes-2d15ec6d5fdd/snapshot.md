## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] function[17,21|17,20] ident[21,26] right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="font-family" name[4,15] value[17,27]
      value: Function[17,27] name="var" name[17,20]
        value: Ident[21,26] value="--ff1"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: var(--ff1);
}

```

## prints {"mode":"minify"}: code

```
a{font-family:var(--ff1)}
```

## prints {"mode":"copy"}: code

```
a { font-family: var(--ff1); }
```
