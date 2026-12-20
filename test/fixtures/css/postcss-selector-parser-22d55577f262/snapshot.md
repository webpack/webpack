## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] colon[3,4] string[4,9|5,8] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: String[4,9] value="wow" value[5,8]
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
a b:"wow" {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b:"wow"{color:red}
```

## prints {"mode":"copy"}: code

```
a b:"wow"{color:red}
```
