## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[8,8]:eof-in-string string[6,8|7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="--s" name[2,5] value[6,8]
      value: String[6,8] value="x" value[7,8]
```

## parses: errors

```
error[8,8]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --s: "x";
}

```

## prints {"mode":"minify"}: code

```
a{--s:"x
```

## prints {"mode":"copy"}: code

```
a{--s:"x
```
