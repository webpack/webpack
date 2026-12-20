## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,13] colon[13,14] function[14,18|14,17] ident[18,21] right-parenthesis[21,22] semicolon[22,23] ident[23,30] colon[30,31] ident[31,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--v" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,22] name="color" name[8,13] value[14,22]
      value: Function[14,22] name="var" name[14,17]
        value: Ident[18,21] value="--v"
    declarations[2]: Declaration[23,36] name="display" name[23,30] value[31,36]
      value: Ident[31,36] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  --v: 1;
  color: var(--v);
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a{--v:1;color:var(--v);display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{--v:1;color:var(--v);display:block}
```

## prints {"mode":"copy"}: code

```
a{--v:1;color:var(--v);display:block}
```
