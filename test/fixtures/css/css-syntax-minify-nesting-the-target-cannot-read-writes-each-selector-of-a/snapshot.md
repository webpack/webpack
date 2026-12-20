## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] ident[4,5] comma[5,6] delim[6,7] whitespace[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,20] block[9,20]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: Ident[4,5] value="b"
      prelude[3]: Comma[5,6] value=","
      prelude[4]: Delim[6,7] value="&"
      prelude[5]: Whitespace[7,8] value=" "
      prelude[6]: Ident[8,9] value="c"
      declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
        value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  & b,
  & c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{& b,& c{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a b,a c{color:red}
```

## prints {"mode":"copy"}: code

```
a{& b,& c{color:red}}
```
