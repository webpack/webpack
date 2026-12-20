## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="A"
    declarations: Declaration[2,7] name="TOP" name[2,5] value[6,7]
      value: Ident[6,7] value="A"
```

## prints {"mode":"beautify"}: code

```
A {
  top: a;
}

```

## prints {"mode":"minify"}: code

```
A{top:a}
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
A{top:a}
```

## prints {"mode":"copy"}: code

```
A{TOP:A
```
