## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] function[15,19|15,18] ident[19,24] comma[24,25] whitespace[25,26] ident[26,30] right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,31]
      value[0]: Ident[11,14] value="red"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Function[15,31] name="var" name[15,18]
        value[0]: Ident[19,24] value="--foo"
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: Ident[26,30] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red var(--foo, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:red var(--foo,blue)}
```

## prints {"mode":"copy"}: code

```
a { color: red var(--foo, blue); }
```
