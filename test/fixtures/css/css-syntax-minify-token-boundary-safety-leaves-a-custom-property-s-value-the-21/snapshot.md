## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[9,9]:eof-in-string string[6,9|7,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--s" name[2,5] value[6,9]
      value: String[6,9] value="x" value[7,9]
```

## parses: errors

```
error[9,9]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --s: "x";
}

```

## prints {"mode":"minify"}: code

```
a{--s:"x"}
```

## prints {"mode":"copy"}: code

```
a{--s:"x\
```
