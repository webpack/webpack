## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] semicolon[29,30] ident[30,35] colon[35,36] function[36,40|36,39] ident[40,43] right-parenthesis[43,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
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
      declarations[0]: Declaration[15,29] name="color" name[15,20] value[21,29]
        value: Function[21,29] name="var" name[21,24]
          value: Ident[25,28] value="--a"
      declarations[1]: Declaration[30,44] name="color" name[30,35] value[36,44]
        value: Function[36,44] name="var" name[36,39]
          value: Ident[40,43] value="--b"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{color:var(--a);color:var(--b)}}
```
