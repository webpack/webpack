## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,22] block[7,22]
    prelude[0]: Ident[5,6] value="b"
    prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[9,21] name="color" name[9,14] value[16,20]
      value: Ident[16,20] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
b{color:pink}
```

## prints {"mode":"copy"}: code

```
a {}
b { color: pink }

```
