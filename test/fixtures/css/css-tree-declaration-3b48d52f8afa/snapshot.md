## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--var" name[2,7] value[8,13]
      value: Ident[8,13] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: value;
}

```

## prints {"mode":"minify"}: code

```
a{--var:value}
```

## prints {"mode":"copy"}: code

```
a{--var:value}
```
