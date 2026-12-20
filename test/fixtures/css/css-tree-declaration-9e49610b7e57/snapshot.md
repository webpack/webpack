## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="--var" name[2,7] value[8,20]
      value: SimpleBlock[8,20] value="{"
        value[0]: Delim[9,10] value="!"
        value[1]: Ident[10,19] value="important"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: {!important};
}

```

## prints {"mode":"minify"}: code

```
a{--var:{!important}}
```

## prints {"mode":"copy"}: code

```
a{--var:{!important}}
```
