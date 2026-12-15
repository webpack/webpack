## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] ident[29,31] whitespace[31,32] ident[32,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,16] block[5,16]
    prelude[0]: Ident[0,3] value="nav"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="a"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[16,29] block[17,29]
    prelude: Ident[16,17] value="p"
    declarations: Declaration[18,28] name="color" name[18,23] value[24,28]
      value: Ident[24,28] value="blue"
  rules[2]: QualifiedRule[29,45] block[34,45]
    prelude[0]: Ident[29,31] value="ul"
    prelude[1]: Whitespace[31,32] value=" "
    prelude[2]: Ident[32,34] value="li"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
nav a {
  color: red;
}
p {
  color: blue;
}
ul li {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
nav a{color:red}p{color:blue}ul li{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
nav a,ul li{color:red}p{color:blue}
```

## prints {"mode":"copy"}: code

```
nav a{color:red}p{color:blue}ul li{color:red}
```
