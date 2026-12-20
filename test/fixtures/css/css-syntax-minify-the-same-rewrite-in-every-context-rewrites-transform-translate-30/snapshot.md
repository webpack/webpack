## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,35|25,34] dimension[35,39|35,36|36,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="layer" name[1,6] block[11,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,41] block[14,41]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,40] name="transform" name[15,24] value[25,40]
        value: Function[25,40] name="translate" name[25,34]
          value: Dimension[35,39] name="rem" value=1 integer name[36,39] value[35,36]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translate(1rem)}}
```
