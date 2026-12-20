## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] whitespace[7,8] semicolon[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## parses: errors

```
warning[8,9]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  foo\\;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{foo\\;color:red}
```

## prints {"mode":"copy"}: code

```
a{foo\\ ;color:red}
```
