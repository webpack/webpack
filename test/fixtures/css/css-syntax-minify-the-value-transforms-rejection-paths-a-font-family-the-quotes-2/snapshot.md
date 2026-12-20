## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,23|15,22] comma[23,24] string[24,36|25,35] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="font-family" name[2,13] value[14,36]
      value[0]: String[14,23] value="Foo Bar" value[15,22]
      value[1]: Comma[23,24] value=","
      value[2]: String[24,36] value="sans-serif" value[25,35]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Foo Bar", "sans-serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Foo Bar,"sans-serif"}
```

## prints {"mode":"copy"}: code

```
a{font-family:"Foo Bar","sans-serif"}
```
