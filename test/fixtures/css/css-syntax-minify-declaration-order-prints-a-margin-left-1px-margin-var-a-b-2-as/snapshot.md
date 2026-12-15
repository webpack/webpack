## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,24] colon[24,25] function[25,29|25,28] ident[29,32] right-parenthesis[32,33] semicolon[33,34] ident[34,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="margin-left" name[2,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    declarations[1]: Declaration[18,33] name="margin" name[18,24] value[25,33]
      value: Function[25,33] name="var" name[25,28]
        value: Ident[29,32] value="--a"
    declarations[2]: Declaration[34,39] name="--b" name[34,37] value[38,39]
      value: Number[38,39] value=2 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: 1px;
  margin: var(--a);
  --b: 2;
}

```

## prints {"mode":"minify"}: code

```
a{--b:2;margin-left:1px;margin:var(--a)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{--b:2;margin:var(--a)}
```

## prints {"mode":"copy"}: code

```
a{margin-left:1px;margin:var(--a);--b:2}
```
