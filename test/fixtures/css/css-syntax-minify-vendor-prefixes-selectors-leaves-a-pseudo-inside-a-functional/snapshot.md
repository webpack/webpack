## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] ident[6,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Ident[6,14] value="autofill"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(:autofill) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(:autofill){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
:not(:autofill){color:red}
```

## prints {"mode":"copy"}: code

```
:not(:autofill){color:red}
```
