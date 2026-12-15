## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,15|9,14] number[15,16]integer semicolon[16,17] whitespace[17,18] number[18,19]integer right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="top" name[4,7] value[9,20]
      value: Function[9,20] name="--foo" name[9,14]
        value[0]: Number[15,16] value=1 integer value[15,16]
        value[1]: Semicolon[16,17] value=";"
        value[2]: Whitespace[17,18] value=" "
        value[3]: Number[18,19] value=2 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  top: --foo(1; 2);
}

```

## prints {"mode":"minify"}: code

```
a{top:--foo(1;2)}
```

## prints {"mode":"copy"}: code

```
a { top: --foo(1; 2); }
```
