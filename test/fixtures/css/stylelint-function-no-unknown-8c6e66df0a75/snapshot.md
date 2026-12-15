## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="top" name[4,7] value[9,17]
      value: Function[9,17] name="foo" name[9,12]
        value: Dimension[13,16] name="px" value=5 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  top: foo(5px);
}

```

## prints {"mode":"minify"}: code

```
a{top:foo(5px)}
```

## prints {"mode":"copy"}: code

```
a { top: foo(5px); }
```
