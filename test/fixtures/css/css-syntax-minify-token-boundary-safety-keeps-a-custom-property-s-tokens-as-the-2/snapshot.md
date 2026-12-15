## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,10] dimension[10,13|10,11|11,13]integer comment[13,18|15,16|13,15]/* dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="--x" name[2,5] value[6,25]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      value[3]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[4]: Whitespace[21,22] value=" "
      value[5]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px 1px/*c*/1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 1px 1px 1px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px 1px/*c*/1px 1px}
```
