## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] hash[6,15|7,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value: Hash[6,15] value="7bffff80" name[7,15]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: #7bffff80;
}

```

## prints {"mode":"minify"}: code

```
a{--x:#7bffff80}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{--x:#7bffff80}
```

## prints {"mode":"copy"}: code

```
a{--x:#7bffff80}
```
