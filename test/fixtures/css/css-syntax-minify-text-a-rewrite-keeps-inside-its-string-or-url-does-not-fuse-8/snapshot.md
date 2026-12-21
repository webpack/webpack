## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="p"
    rules: QualifiedRule[2,17] block[6,17]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Ident[3,6] value="div"
      declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
        value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
p {
  &div {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
p{&div{color:red}}
```

## prints {"mode":"copy"}: code

```
p{&div{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
div:is(p){color:red}
```
