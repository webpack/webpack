## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] whitespace[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] ident[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[11,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,11] name="not" name[2,5]
      value[0]: Delim[6,7] value="*"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Delim[8,9] value="."
      value[3]: Ident[9,10] value="g"
    declarations: Declaration[12,15] name="b" name[12,13] value[14,15]
      value: Ident[14,15] value="c"
```

## prints {"mode":"beautify"}: code

```
a:not(* .g) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:not(* .g){b:c}
```

## prints {"mode":"copy"}: code

```
a:not(* .g){b:c}
```
