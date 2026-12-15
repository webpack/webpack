## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value: Ident[6,15] value="system-ui"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: system-ui;
}

```

## prints {"mode":"minify"}: code

```
a{--x:system-ui}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{--x:system-ui}
```

## prints {"mode":"copy"}: code

```
a{--x:system-ui}
```
