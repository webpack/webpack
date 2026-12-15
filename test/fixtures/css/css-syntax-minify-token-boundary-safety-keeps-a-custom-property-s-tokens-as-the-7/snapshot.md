## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer comment[9,14|11,12|9,11]/* comment[14,20|16,18|14,16]/* dimension[20,23|20,21|21,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="--x" name[2,5] value[6,23]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px/*c*//*!k*/2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px/*!k*/2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px/*c*//*!k*/2px}
```
