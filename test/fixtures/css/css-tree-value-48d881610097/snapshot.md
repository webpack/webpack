## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,12]integer number[12,16]integer delim[16,17] delim[17,18] delim[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,12] value=123456 integer value[5,12]
      value[2]: Number[12,16] value=-123 integer value[12,16]
      value[3]: Delim[16,17] value="?"
      value[4]: Delim[17,18] value="?"
      value[5]: Delim[18,19] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+123456-123???;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 123456-123???}
```

## prints {"mode":"copy"}: code

```
a{p:u+123456-123???}
```
