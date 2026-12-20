## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,7] right-parenthesis[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value: Ident[4,7] value="div"
    prelude[2]: Delim[8,9] value="."
    prelude[3]: Ident[9,10] value="a"
    declarations: Declaration[11,14] name="x" name[11,12] value[13,14]
      value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
:is(div).a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
div.a{x:1}
```

## prints {"mode":"copy"}: code

```
:is(div).a{x:1}
```
