## tokenizes: tokens

```
ident[0,1] warning[1,2]:invalid-escape delim[1,2] whitespace[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[3,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="�"
    prelude[2]: Whitespace[2,3] value="\n"
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
```

## parses: errors

```
warning[1,2]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a/**/\
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a/**/\
{color:red}
```

## prints {"mode":"copy"}: code

```
a\
{color:red}
```
