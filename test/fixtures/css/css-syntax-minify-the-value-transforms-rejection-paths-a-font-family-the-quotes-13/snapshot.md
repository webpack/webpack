## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,21|15,20] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="font-family" name[2,13] value[14,21]
      value: String[14,21] value="serif" value[15,20]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"serif"}
```

## prints {"mode":"copy"}: code

```
a{font-family:"serif"}
```
