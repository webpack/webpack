## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] semicolon[16,17] ident[17,21] colon[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="width" name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--a"
    declarations[1]: Declaration[17,30] name="size" name[17,21] value[22,30]
      value: Function[22,30] name="var" name[22,25]
        value: Ident[26,29] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  width: var(--a);
  size: var(--b);
}

```

## prints {"mode":"minify"}: code

```
a{width:var(--a);size:var(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{width:var(--a);size:var(--b)}
```

## prints {"mode":"copy"}: code

```
a{width:var(--a);size:var(--b)}
```
