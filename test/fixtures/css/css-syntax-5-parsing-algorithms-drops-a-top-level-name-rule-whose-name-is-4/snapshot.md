## tokenizes: tokens

```
ident[0,2] colon[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[3,8]
    prelude[0]: Ident[0,2] value="-a"
    prelude[1]: Colon[2,3] value=":"
    declarations: Declaration[4,7] name="x" name[4,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
```

## prints {"mode":"beautify"}: code

```
-a: {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
-a:{x:1}
```

## prints {"mode":"copy"}: code

```
-a:{x:1}
```
