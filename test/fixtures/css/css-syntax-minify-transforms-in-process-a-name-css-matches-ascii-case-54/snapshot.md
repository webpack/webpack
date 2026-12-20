## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] semicolon[16,17] ident[17,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="color" name[2,7] value[8,16]
      value: Function[8,16] name="VAR" name[8,11]
        value: Ident[12,15] value="--x"
    declarations[1]: Declaration[17,29] name="display" name[17,24] value[25,29]
      value: Ident[25,29] value="GRID"
```

## prints {"mode":"beautify"}: code

```
a {
  color: VAR(--x);
  display: grid;
}

```

## prints {"mode":"minify"}: code

```
a{color:VAR(--x);display:grid}
```

## prints {"mode":"copy"}: code

```
a{color:VAR(--x);display:GRID}
```
