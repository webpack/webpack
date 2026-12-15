## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,17|15,16|16,17]integer right-parenthesis[17,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="width" name[4,9] value[11,18]
      value: Function[11,18] name="foo" name[11,14]
        value: Dimension[15,17] name="x" value=1 integer name[16,17] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  width: foo(1x);
}

```

## prints {"mode":"minify"}: code

```
a{width:foo(1x)}
```

## prints {"mode":"copy"}: code

```
a { width: foo(1x); }
```
