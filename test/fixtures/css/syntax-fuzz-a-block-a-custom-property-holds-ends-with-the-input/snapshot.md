## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--a" name[2,5] value[6,9]
      value: SimpleBlock[6,9] value="{"
        value[0]: Ident[7,8] value="a"
        value[1]: Colon[8,9] value=":"
```

## prints {"mode":"beautify"}: code

```
a {
  --a: {
    a: ;
  };
}

```

## prints {"mode":"minify"}: code

```
a{--a:{a:
```

## prints {"mode":"copy"}: code

```
a{--a:{a:
```
