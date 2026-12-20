## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] function[23,28|23,27] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] delim[36,37] number[37,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="scope" name[1,6] block[13,41]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,40] block[16,40]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,39] name="width" name[17,22] value[23,39]
        value: Function[23,39] name="calc" name[23,27]
          value[0]: Function[28,36] name="var" name[28,31]
            value: Ident[32,35] value="--w"
          value[1]: Delim[36,37] value="*"
          value[2]: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{width:calc(var(--w)*2)}}
```
