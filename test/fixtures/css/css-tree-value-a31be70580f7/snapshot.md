## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] number[5,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Delim[4,5] value="#"
      value[1]: Number[5,9] value=123 integer value[5,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: #+123;
}

```

## prints {"mode":"minify"}: code

```
a{p:# 123}
```

## prints {"mode":"copy"}: code

```
a{p:#+123}
```
