## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] whitespace[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[8,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,8] name="not" name[2,5]
      value: Whitespace[6,7] value=" "
    declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a:not() {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:not(){top:0}
```

## prints {"mode":"copy"}: code

```
a:not( ){top:0}
```
