## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="--a" name[2,5] value[6,7]
      value: SimpleBlock[6,7] value="{"
```

## prints {"mode":"beautify"}: code

```
a {
  --a: {};
}

```

## prints {"mode":"minify"}: code

```
a{--a:{
```

## prints {"mode":"copy"}: code

```
a{--a:{
```
