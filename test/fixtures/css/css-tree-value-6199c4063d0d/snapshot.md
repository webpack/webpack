## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,9]integer delim[9,10] delim[10,11] delim[11,12] delim[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,9] value=123 integer value[5,9]
      value[2]: Delim[9,10] value="?"
      value[3]: Delim[10,11] value="?"
      value[4]: Delim[11,12] value="?"
      value[5]: Delim[12,13] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+123????;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 123????}
```

## prints {"mode":"copy"}: code

```
a{p:u+123????}
```
