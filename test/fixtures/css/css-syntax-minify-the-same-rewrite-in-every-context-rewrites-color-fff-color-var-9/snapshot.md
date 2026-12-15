## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="layer" name[1,6] block[11,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,30] block[14,30]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,29] name="color" name[15,20] value[21,29]
        value: Function[21,29] name="var" name[21,24]
          value: Ident[25,28] value="--c"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{color:var(--c)}}
```
