## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] function[25,30|25,29] function[30,34|30,33] ident[34,37] right-parenthesis[37,38] delim[38,39] number[39,40]integer right-parenthesis[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="starting-style" name[1,15] block[15,43]
    rules: QualifiedRule[16,42] block[18,42]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,41] name="width" name[19,24] value[25,41]
        value: Function[25,41] name="calc" name[25,29]
          value[0]: Function[30,38] name="var" name[30,33]
            value: Ident[34,37] value="--w"
          value[1]: Delim[38,39] value="*"
          value[2]: Number[39,40] value=2 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{width:calc(var(--w)*2)}}
```
