## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="c"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="00f" name[9,12]
```

## prints {"mode":"beautify"}: code

```
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
c{color:#00f}
```

## prints {"mode":"copy"}: code

```
c{color:#00f}
```
