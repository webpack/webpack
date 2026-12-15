## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,7|5,6] whitespace[7,8] function[8,13|8,12] ident[13,16] right-parenthesis[16,17] whitespace[17,18] string[18,21|19,20] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value[0]: String[4,7] value="(" value[5,6]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Function[8,17] name="attr" name[8,12]
        value: Ident[13,16] value="foo"
      value[3]: Whitespace[17,18] value=" "
      value[4]: String[18,21] value=")" value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  p: '(' attr(foo) ')';
}

```

## prints {"mode":"minify"}: code

```
a{p:"("attr(foo)")"}
```

## prints {"mode":"copy"}: code

```
a{p:'(' attr(foo) ')'}
```
