## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="NTH-CHILD" name[1,10]
      value: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(2n){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
:NTH-CHILD(2n){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
:nth-child(2n){color:red}
```

## prints {"mode":"copy"}: code

```
:NTH-CHILD(2n){color:red}
```
