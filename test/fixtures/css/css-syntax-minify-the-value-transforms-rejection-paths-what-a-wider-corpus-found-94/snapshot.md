## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,18]number right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--x" name[2,5] value[6,18]
      value: Number[6,18] value=1.4285714286 value[6,18]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1.4285714286;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1.4285714286}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:1.42857143}
```

## prints {"mode":"copy"}: code

```
a{--x:1.4285714286}
```
