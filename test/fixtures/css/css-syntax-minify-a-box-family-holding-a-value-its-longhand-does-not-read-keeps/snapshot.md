## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] semicolon[22,23] ident[23,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,53] colon[53,54] number[54,55]integer semicolon[55,56] ident[56,68] colon[68,69] number[69,70]integer right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[1,71]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="padding-top" name[2,13] value[14,22]
      value: Function[14,22] name="foo" name[14,17]
        value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    declarations[1]: Declaration[23,38] name="padding-right" name[23,36] value[37,38]
      value: Number[37,38] value=0 integer value[37,38]
    declarations[2]: Declaration[39,55] name="padding-bottom" name[39,53] value[54,55]
      value: Number[54,55] value=0 integer value[54,55]
    declarations[3]: Declaration[56,70] name="padding-left" name[56,68] value[69,70]
      value: Number[69,70] value=0 integer value[69,70]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-top: foo(1px);
  padding-right: 0;
  padding-bottom: 0;
  padding-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding-top:foo(1px);padding-right:0;padding-bottom:0;padding-left:0}
```

## prints {"mode":"copy"}: code

```
a{padding-top:foo(1px);padding-right:0;padding-bottom:0;padding-left:0}
```
