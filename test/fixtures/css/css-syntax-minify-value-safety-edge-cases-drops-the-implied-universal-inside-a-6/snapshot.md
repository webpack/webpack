## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] delim[7,8] delim[8,9] delim[9,10] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] ident[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[12,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="not" name[2,5]
      value[0]: Delim[6,7] value="*"
      value[1]: Delim[7,8] value="|"
      value[2]: Delim[8,9] value="*"
      value[3]: Delim[9,10] value="."
      value[4]: Ident[10,11] value="g"
    declarations: Declaration[13,16] name="b" name[13,14] value[15,16]
      value: Ident[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
a:not(*|*.g) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:not(*|*.g){b:c}
```

## prints {"mode":"copy"}: code

```
a:not(*|*.g){b:c}
```
