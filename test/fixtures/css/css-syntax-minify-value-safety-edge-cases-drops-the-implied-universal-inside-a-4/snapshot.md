## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[8,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,8] name="not" name[2,5]
      value: Delim[6,7] value="*"
    declarations: Declaration[9,12] name="b" name[9,10] value[11,12]
      value: Ident[11,12] value="c"
```

## prints {"mode":"beautify"}: code

```
a:not(*) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:not(*){b:c}
```

## prints {"mode":"copy"}: code

```
a:not(*){b:c}
```
