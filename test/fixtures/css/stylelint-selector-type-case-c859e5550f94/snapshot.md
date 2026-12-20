## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[6,22]
    prelude[0]: Ident[0,5] value="myFoo"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[8,19] name="color" name[8,13] value[15,19]
      value: Ident[15,19] value="pink"
```

## prints {"mode":"beautify"}: code

```
myFoo {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
myFoo{color:pink}
```

## prints {"mode":"copy"}: code

```
myFoo { color: pink; }
```
