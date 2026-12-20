## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] whitespace[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="+"
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Delim[5,6] value="."
    prelude[6]: Ident[6,7] value="m"
    declarations: Declaration[8,11] name="c" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
.a + .m {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a+.m{c:1}
```

## prints {"mode":"copy"}: code

```
.a + .m{c:1}
```
