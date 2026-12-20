## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,14|11,12|12,14]integer right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="nth-child" name[1,10]
      value: Dimension[11,14] name="nn" value=3 integer name[12,14] value[11,12]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(3nn) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(3nn){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(3nn){color:red}
```
