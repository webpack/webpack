## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,24|15,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="font-family" name[2,13] value[14,24]
      value: String[14,24] value="My  Font" value[15,23]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "My  Font";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"My  Font"}
```

## prints {"mode":"copy"}: code

```
a{font-family:"My  Font"}
```
