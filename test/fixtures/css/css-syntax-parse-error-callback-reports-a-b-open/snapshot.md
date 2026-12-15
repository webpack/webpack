## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[9,9]:eof-in-string string[4,9|5,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value: String[4,9] value="open" value[5,9]
```

## parses: errors

```
error[9,9]:eof-in-string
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
a{b:"open
```
