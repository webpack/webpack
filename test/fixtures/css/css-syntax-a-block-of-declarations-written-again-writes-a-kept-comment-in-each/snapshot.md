## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] comment[12,21|14,19|12,14]/* right-curly-bracket[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] comment[35,44|37,42|35,37]/* right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,21] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[23,45] block[25,45]
    prelude[0]: Delim[23,24] value="."
    prelude[1]: Ident[24,25] value="b"
    declarations: Declaration[26,44] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red /*!kept*/;
}
.b {
  color: red /*!kept*/;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}/*!kept*/.b{color:red}/*!kept*/
```

## prints {"mode":"copy"}: code

```
.a{color:red/*!kept*/}
.b{color:red/*!kept*/}
```
