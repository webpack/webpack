## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,5] delim[5,6] ident[6,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,2] value="ns"
    prelude[1]: Delim[2,3] value="|"
    prelude[2]: Ident[3,5] value="h1"
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="foo"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
ns|h1.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
ns|h1.foo{color:red}
```

## prints {"mode":"copy"}: code

```
ns|h1.foo{color:red}
```
