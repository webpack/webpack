## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,14] colon[14,15] dimension[15,18|15,16|16,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--x" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,18] name="margin" name[8,14] value[15,18]
      value: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1;
  margin: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1;margin:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{--x:1;margin:1px}
```

## prints {"mode":"copy"}: code

```
a{--x:1;margin:1px}
```
