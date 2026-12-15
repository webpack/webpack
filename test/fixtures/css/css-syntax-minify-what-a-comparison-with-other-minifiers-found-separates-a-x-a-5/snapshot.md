## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] number[8,10]number right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="x" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Delim[6,7] value="-"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Number[8,10] value=0.5 value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  x: a - 0.5;
}

```

## prints {"mode":"minify"}: code

```
a{x:a - .5}
```

## prints {"mode":"copy"}: code

```
a{x:a - .5}
```
