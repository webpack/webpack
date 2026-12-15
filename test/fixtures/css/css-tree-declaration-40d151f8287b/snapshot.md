## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--var" name[2,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --var: ;
}

```

## prints {"mode":"minify"}: code

```
a{--var:}
```

## prints {"mode":"copy"}: code

```
a{--var: }
```
