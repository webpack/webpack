## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="inset" name[2,7] value[8,20]
      value: Ident[8,20] value="revert-layer"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: revert-layer;
}

```

## prints {"mode":"minify"}: code

```
a{inset:revert-layer}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{top:revert-layer;right:revert-layer;bottom:revert-layer;left:revert-layer}
```

## prints {"mode":"copy"}: code

```
a{inset:revert-layer}
```
