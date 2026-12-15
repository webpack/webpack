## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="font-family" name[2,13] value[14,17]
      value: Ident[14,17] value="Foo"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Foo;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Foo}
```

## prints {"mode":"copy"}: code

```
a{font-family:Foo}
```
