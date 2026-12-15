## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] warning[5,6]:invalid-escape delim[5,6] whitespace[6,7] semicolon[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## parses: errors

```
warning[5,6]:invalid-escape warning[7,8]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  foo\
;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{foo\
;color:red}
```

## prints {"mode":"copy"}: code

```
a{foo\
;color:red}
```
