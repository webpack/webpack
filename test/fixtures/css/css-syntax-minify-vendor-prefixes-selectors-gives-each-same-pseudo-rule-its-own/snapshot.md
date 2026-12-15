## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] colon[24,25] colon[25,26] ident[26,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,13] value="placeholder"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
  rules[1]: QualifiedRule[24,49] block[37,49]
    prelude[0]: Colon[24,25] value=":"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Ident[26,37] value="placeholder"
    declarations: Declaration[38,48] name="color" name[38,43] value[44,48]
      value: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
::placeholder {
  color: red;
}
::placeholder {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
::placeholder{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
::-webkit-input-placeholder{color:blue}::placeholder{color:blue}
```

## prints {"mode":"copy"}: code

```
::placeholder{color:red}::placeholder{color:blue}
```
