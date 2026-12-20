## tokenizes: tokens

```
delim[0,1] ident[1,2] delim[2,3] comment[3,7|5,5|3,5]/* delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="+"
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,9] value="m"
    declarations: Declaration[10,13] name="c" name[10,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
.a +/**/.m {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a+.m{c:1}
```

## prints {"mode":"copy"}: code

```
.a+/**/.m{c:1}
```
