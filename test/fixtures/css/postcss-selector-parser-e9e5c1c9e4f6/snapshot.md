## tokenizes: tokens

```
string[0,8|1,7] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude: String[0,8] value="string" value[1,7]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
"string" {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
"string"{color:red}
```

## prints {"mode":"copy"}: code

```
"string"{color:red}
```
