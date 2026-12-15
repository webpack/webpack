## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] dimension[21,25|21,23|23,25]integer semicolon[25,26] ident[26,31] colon[31,32] function[32,37|32,36] function[37,41|37,40] ident[41,44] right-parenthesis[44,45] delim[45,46] number[46,47]integer right-parenthesis[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="layer" name[1,6] block[11,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,49] block[14,49]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,25] name="width" name[15,20] value[21,25]
        value: Dimension[21,25] name="px" value=10 integer name[23,25] value[21,23]
      declarations[1]: Declaration[26,48] name="width" name[26,31] value[32,48]
        value: Function[32,48] name="calc" name[32,36]
          value[0]: Function[37,45] name="var" name[37,40]
            value: Ident[41,44] value="--w"
          value[1]: Delim[45,46] value="*"
          value[2]: Number[46,47] value=2 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{width:10px;width:calc(var(--w)*2)}}
```
