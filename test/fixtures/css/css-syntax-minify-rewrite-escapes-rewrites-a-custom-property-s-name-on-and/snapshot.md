## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="--x.y" name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  --x\2e y: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--x\.y:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
a{--x\2e y:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
a{--x\.y:1}
```

## prints {"mode":"copy"}: code

```
a{--x\2e y:1}
```
