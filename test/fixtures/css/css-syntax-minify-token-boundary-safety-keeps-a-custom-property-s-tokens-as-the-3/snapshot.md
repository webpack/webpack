## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,10] comment[10,15|12,13|10,12]/* whitespace[15,16] dimension[16,19|16,17|17,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--x" name[2,5] value[6,19]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Whitespace[15,16] value=" "
      value[3]: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px /*c*/ 2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px /*c*/ 2px}
```
