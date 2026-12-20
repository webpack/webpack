## tokenizes: tokens

```
whitespace[0,2] delim[2,3] delim[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[2,20] block[9,20]
    prelude[0]: Delim[2,3] value="&"
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,9] value="class"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
&.class {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
&.class{color:red}
```

## prints {"mode":"copy"}: code

```
  &.class{color:red}
```
