## tokenizes: tokens

```
delim[0,1] delim[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,13] right-curly-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Delim[1,2] value="#"
  rules[1]: QualifiedRule[14,25] block[14,25]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.# {
  $classname;
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.#{$classname}{color:red}
```

## prints {"mode":"copy"}: code

```
.#{$classname}{color:red}
```
