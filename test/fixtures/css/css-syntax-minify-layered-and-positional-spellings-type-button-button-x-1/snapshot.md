## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,12] right-square-bracket[12,13] comma[13,14] ident[14,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[20,25]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,12] value="button"
    prelude[1]: Comma[13,14] value=","
    prelude[2]: Ident[14,20] value="button"
    declarations: Declaration[21,24] name="x" name[21,22] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
[type="button"],
button {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
button,[type=button]{x:1}
```

## prints {"mode":"copy"}: code

```
[type=button],button{x:1}
```
