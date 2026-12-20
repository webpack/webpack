## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[8,20]
  rules: QualifiedRule[8,20] block[9,20]
    prelude: Ident[8,9] value="a"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
/*! k */
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
/*! k */a{color:red}
```

## prints {"mode":"minify","visit":{"types":["Comment"],"fields":["source"],"exit":false}}: visits

```
Comment[0,8] source="/*! k */"
```

## prints {"mode":"minify","visit":{"types":["Comment"],"fields":["source"],"exit":false}}: code

```
/*! k */a{color:red}
```

## prints {"mode":"copy"}: code

```
/*! k */a{color:red}
```
