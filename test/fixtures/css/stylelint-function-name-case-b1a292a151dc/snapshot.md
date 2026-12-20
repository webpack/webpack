## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,27|13,26] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="padding" name[4,11] value[13,31]
      value: Function[13,31] name="Some-function" name[13,26]
        value: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: some-function(5px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:some-function(5px)}
```

## prints {"mode":"copy"}: code

```
a { padding: Some-function(5px); }
```
