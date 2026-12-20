## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,27] colon[27,28] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,21] name="--v" name[16,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
    declarations[2]: Declaration[22,36] name="color" name[22,27] value[28,36]
      value: Function[28,36] name="var" name[28,31]
        value: Ident[32,35] value="--v"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  --v: 1;
  color: var(--v);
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
a{display:block;--v:1;color:var(--v)}
```
