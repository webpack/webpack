## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,33] colon[33,34] whitespace[34,35] function[35,41|35,40] number[41,42]integer right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,43] name="-webkit-transform" name[16,33] value[35,43]
      value: Function[35,43] name="scale" name[35,40]
        value: Number[41,42] value=1 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  -webkit-transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;-webkit-transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { color: red; -webkit-transform: scale(1); }
```
