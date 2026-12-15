## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] comment[15,20|17,18|15,17]/* right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="expression" name[4,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(/*)*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:expression()}
```

## prints {"mode":"copy"}: code

```
a{p:expression(/*)*/)}
```
