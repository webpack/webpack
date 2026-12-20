## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,35|25,34] dimension[35,38|35,36|36,38]integer comma[38,39] dimension[39,43|39,41|41,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="layer" name[1,6] block[11,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,45] block[14,45]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,44] name="transform" name[15,24] value[25,44]
        value: Function[25,44] name="translate" name[25,34]
          value[0]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
          value[1]: Comma[38,39] value=","
          value[2]: Dimension[39,43] name="vw" value=-2 integer name[41,43] value[39,41]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translate(1px,-2vw)}}
```
