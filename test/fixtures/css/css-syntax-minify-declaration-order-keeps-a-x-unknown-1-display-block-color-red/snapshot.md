## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,21] colon[21,22] ident[22,27] semicolon[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="x-unknown" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,27] name="display" name[14,21] value[22,27]
      value: Ident[22,27] value="block"
    declarations[2]: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  x-unknown: 1;
  display: block;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{x-unknown:1;display:block;color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{x-unknown:1;display:block;color:red}
```

## prints {"mode":"copy"}: code

```
a{x-unknown:1;display:block;color:red}
```
