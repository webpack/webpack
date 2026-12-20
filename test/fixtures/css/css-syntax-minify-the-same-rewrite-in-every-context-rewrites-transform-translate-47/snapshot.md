## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,36|25,35] function[36,41|36,40] percentage[41,43|41,42]integer whitespace[43,44] delim[44,45] whitespace[45,46] dimension[46,49|46,47|47,49]integer right-parenthesis[49,50] right-parenthesis[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="layer" name[1,6] block[11,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,52] block[14,52]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,51] name="transform" name[15,24] value[25,51]
        value: Function[25,51] name="translateZ" name[25,35]
          value: Function[36,50] name="calc" name[36,40]
            value[0]: Percentage[41,43] value=0 integer value[41,42]
            value[1]: Whitespace[43,44] value=" "
            value[2]: Delim[44,45] value="+"
            value[3]: Whitespace[45,46] value=" "
            value[4]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translateZ(calc(0% + 1px))}}
```
