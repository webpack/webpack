## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,13|9,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="color" name[2,7] value[8,13]
      value: Hash[8,13] value="0000" name[9,13]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #0000;
}

```

## prints {"mode":"minify"}: code

```
a{color:#0000}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:transparent}
```

## prints {"mode":"copy"}: code

```
a{color:#0000}
```
