## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,35] colon[35,36] dimension[36,39|36,37|37,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="place-content" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,39] name="justify-content" name[20,35] value[36,39]
      value: Dimension[36,39] name="px" value=2 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  place-content: 1px;
  justify-content: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{place-content:1px;justify-content:2px}
```

## prints {"environment":{"browsers":["chrome 40"]},"mode":"minify"}: code

```
a{align-content:1px;justify-content:2px}
```

## prints {"mode":"copy"}: code

```
a{place-content:1px;justify-content:2px}
```
