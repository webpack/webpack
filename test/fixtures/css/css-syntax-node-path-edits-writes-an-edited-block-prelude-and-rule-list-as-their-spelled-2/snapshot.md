## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-square-bracket[6,7] ident[7,11] right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] ident[14,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--b" name[2,5] value[6,19]
      value[0]: SimpleBlock[6,12] value="["
        value: Ident[7,11] value="blue"
      value[1]: Whitespace[12,13] value=" "
      value[2]: SimpleBlock[13,19] value="{"
        value: Ident[14,18] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  --b: [blue] {blue};
}

```

## prints {"mode":"minify"}: code

```
a{--b:[blue]{blue}}
```

## prints {"mode":"copy"}: code

```
a{--b:[blue] {blue}}
```
