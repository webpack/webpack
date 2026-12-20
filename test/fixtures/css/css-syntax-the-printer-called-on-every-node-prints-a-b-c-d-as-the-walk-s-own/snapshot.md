## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] right-curly-bracket[7,8] error[8,9]:eof-in-escape ident[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="b" name[2,3] value[4,7]
      value[0]: Ident[4,5] value="c"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,7] value="d"
```

## parses: errors

```
error[8,9]:eof-in-escape error[9,9]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  b: c d;
}

```

## prints {"mode":"minify"}: code

```
a{b:c d}
```

## prints {"mode":"copy"}: code

```
a{b:c d}\
```
