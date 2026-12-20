## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] left-parenthesis[17,18] error[27,27]:eof-in-comment comment[18,27|20,27|18,20]/* end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: AtRule[0,10] name="layer" name[1,6] block[8,10]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
  rules[1]: QualifiedRule[10,27] block[12,27]
    prelude[0]: Delim[10,11] value="."
    prelude[1]: Ident[11,12] value="a"
    declarations: Declaration[13,27] name="--x" name[13,16] value[17,27]
      value: SimpleBlock[17,27] value="("
```

## parses: errors

```
error[27,27]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@layer x {
}
.a {
  --x: (/*!@layer*/);
}

```

## prints {"mode":"minify"}: code

```
@layer x{}.a{--x:(/*!@layer
```

## prints {"as":"block-contents","mode":"minify"}: code

```
@layer x{}.a{--x:(/*!@layer}
```

## prints {"mode":"copy"}: code

```
@layer x{}.a{--x:(/*!@layer
```
