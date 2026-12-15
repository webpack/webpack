## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,36|25,35] function[36,41|36,40] dimension[41,45|41,42|42,45]integer whitespace[45,46] delim[46,47] whitespace[47,48] percentage[48,50|48,49]integer right-parenthesis[50,51] right-parenthesis[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="layer" name[1,6] block[11,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,53] block[14,53]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,52] name="transform" name[15,24] value[25,52]
        value: Function[25,52] name="translateX" name[25,35]
          value: Function[36,51] name="calc" name[36,40]
            value[0]: Dimension[41,45] name="rem" value=1 integer name[42,45] value[41,42]
            value[1]: Whitespace[45,46] value=" "
            value[2]: Delim[46,47] value="-"
            value[3]: Whitespace[47,48] value=" "
            value[4]: Percentage[48,50] value=0 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translateX(calc(1rem - 0%));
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
@layer base{.a{transform:translateX(calc(1rem - 0%))}}
```
