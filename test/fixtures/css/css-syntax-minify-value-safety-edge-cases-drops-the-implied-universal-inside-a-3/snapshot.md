## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,10] name="has" name[2,5]
      value[0]: Delim[6,7] value="*"
      value[1]: Delim[7,8] value="."
      value[2]: Ident[8,9] value="g"
    declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
      value: Ident[13,14] value="c"
```

## prints {"mode":"beautify"}: code

```
a:has(*.g) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:has(.g){b:c}
```

## prints {"mode":"copy"}: code

```
a:has(*.g){b:c}
```
