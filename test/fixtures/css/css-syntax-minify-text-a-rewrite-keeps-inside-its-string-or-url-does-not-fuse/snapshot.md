## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] delim[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,15] block[4,15]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Delim[3,4] value="&"
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b& {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b&{color:red}}
```

## prints {"mode":"copy"}: code

```
a{b&{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
b:is(a){color:red}
```
