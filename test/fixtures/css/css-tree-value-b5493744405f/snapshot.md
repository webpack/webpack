## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,13|5,12] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: String[4,13] value="test" value[5,12]
```

## prints {"mode":"beautify"}: code

```
"a {\n  p: \"te\\\r\nst\";\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{p:\"te\\\r\nst\"}"
```

## prints {"mode":"copy"}: code

```
"a{p:\"te\\\r\nst\"}"
```
