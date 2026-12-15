## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] colon[13,14] colon[14,15] ident[15,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[12,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,37] block[26,37]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Colon[14,15] value=":"
      prelude[2]: Ident[15,26] value="placeholder"
      declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
        value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media print{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{::placeholder{color:red}}
```
