## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="bacKground" name[2,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  bac\212Aground: red;
}

```

## prints {"mode":"minify"}: code

```
a{bacKground:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{bacKground:red}
```

## prints {"mode":"copy"}: code

```
a{bac\212Aground:red}
```
