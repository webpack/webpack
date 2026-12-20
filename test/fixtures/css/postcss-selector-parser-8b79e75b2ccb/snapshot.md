## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] ident[2,3] right-curly-bracket[3,4] delim[4,5] left-curly-bracket[5,6] ident[6,7] right-curly-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,4] block[1,4]
    prelude: Delim[0,1] value="#"
  rules[1]: QualifiedRule[4,8] block[5,8]
    prelude: Delim[4,5] value="#"
  rules[2]: QualifiedRule[8,19] block[8,19]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## parses: errors

```
warning[3,4]:unexpected-right-curly-bracket warning[7,8]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
# {
  a;
}
# {
  a;
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#{a}{color:red}
```

## prints {"mode":"copy"}: code

```
#{a}#{a}{color:red}
```
