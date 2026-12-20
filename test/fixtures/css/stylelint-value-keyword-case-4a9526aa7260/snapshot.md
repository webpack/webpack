## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,27] whitespace[27,28] function[28,32|28,31] string[32,49|33,48] right-parenthesis[49,50] whitespace[50,51] ident[51,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,58] name="list-style" name[4,14] value[16,58]
      value[0]: Ident[16,27] value="lower-roman"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Function[28,50] name="url" name[28,31]
        value: String[32,49] value="../img/dino.png" value[33,48]
      value[3]: Whitespace[50,51] value=" "
      value[4]: Ident[51,58] value="outside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: lower-roman url("../img/dino.png") outside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:lower-roman url(../img/dino.png)}
```

## prints {"mode":"copy"}: code

```
a { list-style: lower-roman url('../img/dino.png') outside; }
```
