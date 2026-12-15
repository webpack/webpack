## tokenizes: tokens

```
ident[0,2] at-keyword[2,5|3,5] delim[5,6] ident[6,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,2] value="em"
    prelude[1]: AtKeyword[2,5] value="il" name[3,5]
    prelude[2]: Delim[5,6] value="."
    prelude[3]: Ident[6,9] value="com"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
em@il.com {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
em@il.com{color:red}
```

## prints {"mode":"copy"}: code

```
em@il.com{color:red}
```
