## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] delim[8,9] ident[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,10] block[7,10]
    prelude: Ident[6,7] value="a"
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  !x;
}

```

## prints {"mode":"minify"}: code

```
a{b:c;!x}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{!x
```
