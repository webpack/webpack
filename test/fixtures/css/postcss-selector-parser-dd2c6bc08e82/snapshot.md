## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] left-curly-bracket[5,6] ident[6,9] right-curly-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,10] block[5,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="@"
  rules[1]: QualifiedRule[10,21] block[10,21]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.foo@ {
  bar;
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo@{bar}{color:red}
```

## prints {"mode":"copy"}: code

```
.foo@{bar}{color:red}
```
