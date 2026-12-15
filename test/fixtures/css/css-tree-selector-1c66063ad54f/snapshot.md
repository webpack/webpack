## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] comma[6,7] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="host" name[1,5]
      value[0]: Comma[6,7] value=","
      value[1]: Delim[7,8] value="."
      value[2]: Ident[8,9] value="b"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
:host(, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:host(,.b){color:red}
```
