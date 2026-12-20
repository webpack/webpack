## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] colon[6,7] colon[7,8] ident[8,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="host" name[1,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Colon[7,8] value=":"
      value[2]: Ident[8,14] value="before"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
:host(::before) {
}

```

## prints {"mode":"copy"}: code

```
:host(::before) {}
```
