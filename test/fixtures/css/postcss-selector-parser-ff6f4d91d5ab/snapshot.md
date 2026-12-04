## tokenizes: tokens

```
length 318039, sha256 e71386bcc4a96560
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] right-square-bracket[4,5] left-parenthesis[5,6] whitespace[6,7] right-parenthesis[7,8] left-parenthesis[8,9] whitespace[9,10] right-parenthesi
…
[12002,12003] whitespace[12003,12004] right-parenthesis[12004,12005] left-curly-bracket[12005,12006] ident[12006,12011] colon[12011,12012] ident[12012,12015] right-curly-bracket[12015,12016] end=12016
```

## parses: tree

```
length 388470, sha256 cf6858d253a6620d
Stylesheet[0,12016]
  rules: QualifiedRule[0,12016] block[12005,12016]
    prelude[0]: SimpleBlock[0,5] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[
…
12005] value="("
      value: Whitespace[12003,12004] value=" "
    declarations: Declaration[12006,12015] name="color" name[12006,12011] value[12012,12015]
      value: Ident[12012,12015] value="red"
```

## prints {"mode":"minify"}: code

```
length 8016, sha256 355e057334ae2a7d
[a=b]()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()(
…
)()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()(){color:red}
```
