## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] colon[3,4] ident[4,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,12] value="--foobar"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a,
:--foobar {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:--foobar,a{color:red}
```

## prints {"mode":"copy"}: code

```
a, :--foobar{color:red}
```
