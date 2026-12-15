## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] warning[5,6]:newline-in-string bad-string[2,5|3,5] whitespace[5,6] right-curly-bracket[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="x"
  rules[1]: QualifiedRule[7,19] block[8,19]
    prelude: Ident[7,8] value="y"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## parses: errors

```
warning[5,6]:newline-in-string warning[6,7]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
x {
  'a 
;
}
y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
x{'a 
}y{color:red}
```

## prints {"mode":"copy"}: code

```
x{'a 
}y{color:red}
```
