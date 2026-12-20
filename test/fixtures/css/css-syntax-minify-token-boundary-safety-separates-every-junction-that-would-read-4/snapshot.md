## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] comment[5,9|7,7|5,7]/* ident[9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[4,12]
      value[0]: Delim[4,5] value="#"
      value[1]: Ident[9,12] value="fff"
```

## prints {"mode":"beautify"}: code

```
a {
  b: #/**/fff;
}

```

## prints {"mode":"minify"}: code

```
a{b:# fff}
```

## prints {"mode":"copy"}: code

```
a{b:#/**/fff}
```
