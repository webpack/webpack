## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,9] comment[9,13|11,11|9,11]/* ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--b" name[2,5] value[6,14]
      value[0]: Ident[6,9] value="@"
      value[1]: Ident[13,14] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  --b: \40/**/x;
}

```

## prints {"mode":"minify"}: code

```
a{--b:\40  x}
```

## prints {"mode":"copy"}: code

```
a{--b:\40/**/x}
```
