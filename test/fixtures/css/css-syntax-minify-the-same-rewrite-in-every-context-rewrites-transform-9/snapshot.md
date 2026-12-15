## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,37|25,36] dimension[37,40|37,38|38,40]integer comma[40,41] number[41,42]integer comma[42,43] function[43,48|43,47] percentage[48,50|48,49]integer whitespace[50,51] delim[51,52] whitespace[52,53] dimension[53,56|53,54|54,56]integer right-parenthesis[56,57] right-parenthesis[57,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="layer" name[1,6] block[11,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,59] block[14,59]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,58] name="transform" name[15,24] value[25,58]
        value: Function[25,58] name="translate3d" name[25,36]
          value[0]: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
          value[1]: Comma[40,41] value=","
          value[2]: Number[41,42] value=0 integer value[41,42]
          value[3]: Comma[42,43] value=","
          value[4]: Function[43,57] name="calc" name[43,47]
            value[0]: Percentage[48,50] value=0 integer value[48,49]
            value[1]: Whitespace[50,51] value=" "
            value[2]: Delim[51,52] value="+"
            value[3]: Whitespace[52,53] value=" "
            value[4]: Dimension[53,56] name="px" value=2 integer name[54,56] value[53,54]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
