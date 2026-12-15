## tokenizes: tokens

```
colon[0,1] ident[1,9] comma[9,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,9] value="--foobar"
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    prelude[4]: Ident[11,12] value="a"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:--foobar,
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:--foobar,a{color:red}
```

## prints {"mode":"copy"}: code

```
:--foobar, a{color:red}
```
