## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,23|15,22] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font-family" name[2,13] value[14,23]
      value: String[14,23] value="inherit" value[15,22]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "inherit";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"inherit"}
```

## prints {"mode":"copy"}: code

```
a{font-family:"inherit"}
```
