## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] string[6,9|7,8] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--s" name[2,5] value[6,9]
      value: String[6,9] value="x" value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  --s: "x";
}

```

## prints {"mode":"minify"}: code

```
a{--s:"x"}
```

## prints {"mode":"copy"}: code

```
a{--s:"x"}
```
