## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] error[10,10]:eof-in-string string[8,10|9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--x" name[2,5] value[6,10]
      value: Function[6,10] name="f" name[6,7]
        value: String[8,10] value=")" value[9,10]
```

## parses: errors

```
error[10,10]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(")");
}

```

## prints {"mode":"minify"}: code

```
a{--x:f(")
```

## prints {"mode":"copy"}: code

```
a{--x:f(")
```
