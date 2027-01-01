## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] comment[12,16|14,14|12,14]/* error[19,19]:eof-in-comment comment[16,19|18,19|16,18]/* end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## parses: errors

```
error[19,19]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
a {
  color: red; /**/ /*a*/
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red;/**//*a
```
