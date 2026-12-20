## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,7] whitespace[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="after"
    prelude[3]: Whitespace[7,9] value="  "
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
::after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:after{color:red}
```

## prints {"mode":"copy"}: code

```
::after  {color:red}
```
