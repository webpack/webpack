## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] ident[6,7] right-parenthesis[7,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Ident[6,7] value="b"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Ident[9,10] value="c"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(a, b) c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(a,b) c{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
:is(a,b) c{color:red}
```

## prints {"mode":"copy"}: code

```
:is(a,b) c{color:red}
```
