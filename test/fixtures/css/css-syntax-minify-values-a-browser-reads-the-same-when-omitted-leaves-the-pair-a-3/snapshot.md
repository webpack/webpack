## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="--webpack-light" name[2,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
    declarations[1]: Declaration[20,37] name="--webpack-light" name[20,35] value[36,37]
      value: Number[36,37] value=2 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  --webpack-light: 1;
  --webpack-light: 2;
}

```

## prints {"mode":"minify"}: code

```
a{--webpack-light:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{--webpack-light:1;--webpack-light:2}
```

## prints {"mode":"copy"}: code

```
a{--webpack-light:1;--webpack-light:2}
```
