## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] whitespace[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] function[19,21|19,20] whitespace[21,22] ident[22,23] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[13,25] block[14,25]
    prelude: Ident[13,14] value="b"
    declarations: Declaration[15,24] name="--x" name[15,18] value[19,24]
      value: Function[19,24] name="f" name[19,20]
        value[0]: Whitespace[21,22] value=" "
        value[1]: Ident[22,23] value="g"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  --x: f(g);
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{--x:f(g)}
```

## prints {"mode":"minify","source":"s.css","content":"a{color:red}\nb{--x:f( g)}"}: code

```
a{color:red}b{--x:f(g)}
```

## prints {"mode":"copy"}: code

```
a{color:red}
b{--x:f( g)}
```

## prints {"mode":"minify","map":true}: code

```
a{color:red}b{--x:f(g)}
```

## prints {"mode":"minify","map":true}: map

```
1:0 a{color:red} <- 1:0
1:12 b{--x:f(g)} <- 2:0
```
