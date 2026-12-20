## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="--x" name[2,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
    declarations[1]: Declaration[11,22] name="color" name[11,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  \2d -x: 1;
  \63olor: red;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1;color:red}
```

## prints {"mode":"copy"}: code

```
a{\2d -x:1;\63olor:red}
```
