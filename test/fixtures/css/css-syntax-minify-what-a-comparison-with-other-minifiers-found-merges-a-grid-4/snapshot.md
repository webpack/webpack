## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] string[16,21|17,20] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="grid-template" name[2,15] value[16,21]
      value: String[16,21] value="a b" value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: "a b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a b"}
```

## prints {"mode":"copy"}: code

```
a{grid-template:"a b"}
```
