## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,11] comment[11,17|13,15|11,13]/* whitespace[17,19] dimension[19,22|19,20|20,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--x" name[2,5] value[6,22]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,11] value="  "
      value[2]: Whitespace[17,19] value="  "
      value[3]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px  /*!k*/  2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px /*!k*/ 2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px  /*!k*/  2px}
```
