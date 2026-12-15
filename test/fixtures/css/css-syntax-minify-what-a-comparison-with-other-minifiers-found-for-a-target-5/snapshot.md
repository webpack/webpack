## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] semicolon[16,17] ident[17,22] colon[22,23] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="color" name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--a"
    declarations[1]: Declaration[17,31] name="color" name[17,22] value[23,31]
      value: Function[23,31] name="VAR" name[23,26]
        value: Ident[27,30] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--a);
  color: VAR(--b);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--a);color:VAR(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:VAR(--b)}
```

## prints {"mode":"copy"}: code

```
a{color:var(--a);color:VAR(--b)}
```
