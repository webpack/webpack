## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] string[15,18|16,17] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="expression" name[4,14]
        value: String[15,18] value=")" value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(")");
}

```

## prints {"mode":"minify"}: code

```
a{p:expression(")")}
```

## prints {"mode":"copy"}: code

```
a{p:expression(")")}
```
