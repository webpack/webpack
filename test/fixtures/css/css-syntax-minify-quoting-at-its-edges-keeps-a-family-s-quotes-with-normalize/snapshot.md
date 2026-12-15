## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] string[14,19|15,18] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="font-family" name[2,13] value[14,19]
      value: String[14,19] value="Foo" value[15,18]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Foo";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Foo}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
a{font-family:"Foo"}
```

## prints {"mode":"copy"}: code

```
a{font-family:"Foo"}
```
