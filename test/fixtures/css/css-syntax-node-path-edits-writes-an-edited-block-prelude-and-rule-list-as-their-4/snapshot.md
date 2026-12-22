## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-square-bracket[6,7] hash[7,11|8,11]# end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--y" name[2,5] value[6,11]
      value: SimpleBlock[6,11] value="["
        value: Hash[7,11] value="f00" id name[8,11]
```

## prints {"mode":"beautify"}: code

```
a {
  --y: [#f00];
}

```

## prints {"mode":"minify"}: code

```
a{--y:[#f00
```

## prints {"mode":"copy"}: code

```
a{--y:[#f00
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--y:[blue
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[7,11] !replace
```
