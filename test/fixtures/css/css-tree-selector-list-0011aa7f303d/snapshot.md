## tokenizes: tokens

```
ident[0,1] comma[1,2] comma[2,3] whitespace[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
a, , {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
,a{color:red}
```

## prints {"mode":"copy"}: code

```
a,, {color:red}
```
