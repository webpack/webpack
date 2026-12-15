## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,20] colon[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,26] name="display" name[13,20] value[21,26]
      value: Ident[21,26] value="block"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;display:block}
```

## prints {"mode":"copy"}: code

```
.a{color:red;display:block}
```
