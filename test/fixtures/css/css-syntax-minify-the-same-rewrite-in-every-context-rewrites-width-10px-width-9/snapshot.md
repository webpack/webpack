## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] function[21,26|21,25] function[26,30|26,29] ident[30,33] right-parenthesis[33,34] delim[34,35] number[35,36]integer right-parenthesis[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="layer" name[1,6] block[11,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,38] block[14,38]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,37] name="width" name[15,20] value[21,37]
        value: Function[21,37] name="calc" name[21,25]
          value[0]: Function[26,34] name="var" name[26,29]
            value: Ident[30,33] value="--w"
          value[1]: Delim[34,35] value="*"
          value[2]: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{width:calc(var(--w)*2)}}
```
