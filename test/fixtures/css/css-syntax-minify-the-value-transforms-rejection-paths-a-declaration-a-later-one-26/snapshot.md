## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,18|11,17] semicolon[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="content" name[2,9] value[10,18]
      value: String[10,18] value="a\"b'c" value[11,17]
    declarations[1]: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
  rules[1]: QualifiedRule[29,38] block[30,38]
    prelude: Ident[29,30] value="a"
    declarations: Declaration[31,37] name="left" name[31,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "a\"b'c";
  color: red;
}
a {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{content:"a\"b'c";color:red;left:0}
```

## prints {"mode":"copy"}: code

```
a{content:"a\"b'c";color:red}a{left:0}
```
