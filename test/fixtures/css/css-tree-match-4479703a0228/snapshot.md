## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer whitespace[5,6] ident[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Number[4,5] value=2 integer value[4,5]
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,7] value="n"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Delim[8,9] value="+"
      value[5]: Whitespace[9,10] value=" "
      value[6]: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 2 n + 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:2 n+ 1}
```

## prints {"mode":"copy"}: code

```
a{p:2 n + 1}
```
