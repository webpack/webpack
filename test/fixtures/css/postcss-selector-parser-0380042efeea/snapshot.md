## tokenizes: tokens

```
length 813915, sha256 39aac6ff1f37b1e3
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] right-square-bracket[4,5] left-parenthesis[5,6] whitespace[6,7] right-parenthesis[7,8] left-square-bracket[8,9] ident[9,10] delim[10,11] ident
…
[31997,31998] whitespace[31998,31999] right-parenthesis[31999,32000] left-curly-bracket[32000,32001] ident[32001,32006] colon[32006,32007] ident[32007,32010] right-curly-bracket[32010,32011] end=32011
```

## parses: tree

```
length 1142435, sha256 3da975b1dc15894a
Stylesheet[0,32011]
  rules: QualifiedRule[0,32011] block[32000,32011]
    prelude[0]: SimpleBlock[0,5] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[
…
32000] value="("
      value: Whitespace[31998,31999] value=" "
    declarations: Declaration[32001,32010] name="color" name[32001,32006] value[32007,32010]
      value: Ident[32007,32010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 28018, sha256 aa089654cff7c180
[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b
…
[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]() {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 28011, sha256 89047035036eca30
[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b
…
[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b]()[a=b](){color:red}
```

## prints {"mode":"copy"}: code

```
length 32011, sha256 fa512a100ded8bb5
[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )
…
b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( )[a=b]( ){color:red}
```
