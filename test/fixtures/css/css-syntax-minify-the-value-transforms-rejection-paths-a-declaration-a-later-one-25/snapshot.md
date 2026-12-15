## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,17|11,16] semicolon[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="content" name[2,9] value[10,17]
      value: String[10,17] value="a\";b" value[11,16]
    declarations[1]: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[28,37] block[29,37]
    prelude: Ident[28,29] value="a"
    declarations: Declaration[30,36] name="left" name[30,34] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "a\";b";
  color: red;
}
a {
  left: 0;
}
```

## prints {"mode":"minify"}: code

```
a{content:'a";b';color:red;left:0}
```

## prints {"mode":"copy"}: code

```
a{content:"a\";b";color:red}a{left:0}
```
