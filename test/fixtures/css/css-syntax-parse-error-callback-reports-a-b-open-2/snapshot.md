## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[10,10]:eof-in-string string[4,10|5,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="b" name[2,3] value[4,10]
      value: String[4,10] value="open" value[5,10]
```

## parses: errors

```
error[10,10]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: "open";
}

```

## prints {"mode":"minify"}: code

```
a{b:"open"}
```

## prints {"mode":"copy"}: code

```
a{b:"open\
```
