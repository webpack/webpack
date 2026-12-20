## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer whitespace[10,11] comment[11,17|13,15|11,13]/* whitespace[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] string[33,36|34,35] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,21] name="--x" name[3,6] value[7,21]
      value[0]: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Whitespace[17,18] value=" "
      value[3]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
  rules[1]: QualifiedRule[22,37] block[24,37]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    declarations: Declaration[25,36] name="content" name[25,32] value[33,36]
      value: String[33,36] value="y" value[34,35]
```

## prints {"mode":"beautify"}: code

```
.a {
  --x: 1px /*!k*/ 2px;
}
.b {
  content: "y";
}

```

## prints {"mode":"minify"}: code

```
.a{--x:1px /*!k*/ 2px}.b{content:"y"}
```

## prints {"mode":"copy"}: code

```
.a{--x:1px /*!k*/ 2px}.b{content:'y'}
```
