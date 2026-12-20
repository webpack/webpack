## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] error[9,9]:eof-in-string string[7,9|8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[3,9] block[4,9]
    prelude: Ident[3,4] value="b"
    declarations: Declaration[5,9] name="c" name[5,6] value[7,9]
      value: String[7,9] value="d" value[8,9]
```

## parses: errors

```
error[9,9]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
  c: "d";
}

```

## prints {"mode":"minify"}: code

```
b{c:"d"}
```

## prints {"mode":"copy"}: code

```
a{}b{c:"d
```
