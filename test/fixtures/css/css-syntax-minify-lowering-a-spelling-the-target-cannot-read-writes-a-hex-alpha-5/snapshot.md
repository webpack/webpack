## tokenizes: tokens

```
hash[0,9|1,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: Hash[0,9] value="7bffff80" name[1,9]
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
#7bffff80 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#7bffff80{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
#7bffff80{color:red}
```

## prints {"mode":"copy"}: code

```
#7bffff80{color:red}
```
