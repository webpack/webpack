## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## parses {"entry":"parseARule"}: tree

```
QualifiedRule[0,16] block[2,16]
  prelude[0]: Ident[0,1] value="a"
  prelude[1]: Whitespace[1,2] value=" "
  declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
    value: Ident[11,14] value="red"
```

## prints {"mode":"copy"}: code

```
a { color: red }
```
