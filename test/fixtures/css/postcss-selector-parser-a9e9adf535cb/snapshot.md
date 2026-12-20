## tokenizes: tokens

```
ident[0,4] delim[4,5] ident[5,7] delim[7,8] ident[8,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,4] value="foo"
    prelude[1]: Delim[4,5] value="|"
    prelude[2]: Ident[5,7] value="h1"
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,11] value="foo"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
f\oo|h1.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
f\oo|h1.foo{color:red}
```

## prints {"mode":"copy"}: code

```
f\oo|h1.foo{color:red}
```
