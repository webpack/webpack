## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] hash[21,25|22,25]# semicolon[25,26] ident[26,31] colon[31,32] function[32,36|32,35] ident[36,39] right-parenthesis[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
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
      declarations[0]: Declaration[15,25] name="color" name[15,20] value[21,25]
        value: Hash[21,25] value="fff" id name[22,25]
      declarations[1]: Declaration[26,40] name="color" name[26,31] value[32,40]
        value: Function[32,40] name="var" name[32,35]
          value: Ident[36,39] value="--c"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{color:#fff;color:var(--c)}}
```
