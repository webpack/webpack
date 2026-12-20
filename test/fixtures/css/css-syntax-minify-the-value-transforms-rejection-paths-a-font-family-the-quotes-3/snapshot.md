## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,30|15,29] comma[30,31] ident[31,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="font-family" name[2,13] value[14,36]
      value[0]: String[14,30] value="Helvetica Neue" value[15,29]
      value[1]: Comma[30,31] value=","
      value[2]: Ident[31,36] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Helvetica Neue", Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Helvetica Neue,Arial}
```

## prints {"mode":"copy"}: code

```
a{font-family:"Helvetica Neue",Arial}
```
