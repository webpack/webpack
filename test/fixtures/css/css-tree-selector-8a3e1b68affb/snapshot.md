## tokenizes: tokens

```
ident[0,3] left-curly-bracket[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[3,15]
    prelude: Ident[0,3] value="foo"
    rules: QualifiedRule[4,15] block[4,15]
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
foo {
   {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
foo{{color:red}}
```

## prints {"mode":"copy"}: code

```
foo{{color:red}
```
