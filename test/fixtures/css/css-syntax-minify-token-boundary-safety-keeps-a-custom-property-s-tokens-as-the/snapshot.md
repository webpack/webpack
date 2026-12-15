## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer comment[9,14|11,12|9,11]/* dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px/*c*/2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 2px}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px/*c*/2px}
```
