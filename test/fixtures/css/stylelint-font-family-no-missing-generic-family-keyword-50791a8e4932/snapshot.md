## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] function[17,21|17,20] ident[21,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="font-family" name[4,15] value[17,28]
      value: Function[17,28] name="var" name[17,20]
        value: Ident[21,27] value="--font"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: var(--font);
}

```

## prints {"mode":"minify"}: code

```
a{font-family:var(--font)}
```

## prints {"mode":"copy"}: code

```
a { font-family: var(--font); }
```
