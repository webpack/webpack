## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[5,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,16] name="--gone" name[6,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
:root {
  --gone: red;
}

```

## prints {"mode":"minify"}: code

```
:root{--gone:red}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
:root{--gone:red}
```

## prints {"mode":"copy"}: code

```
:root{--gone:red}
```
