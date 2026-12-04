## tokenizes: tokens

```
length 317938, sha256 44e8b65c24d5e0bd
delim[0,1] function[1,3|1,2] whitespace[3,4] right-parenthesis[4,5] left-parenthesis[5,6] whitespace[6,7] right-parenthesis[7,8] left-parenthesis[8,9] whitespace[9,10] right-parenthesis[10,11] left-pa
…
[11999,12000] whitespace[12000,12001] right-parenthesis[12001,12002] left-curly-bracket[12002,12003] ident[12003,12008] colon[12008,12009] ident[12009,12012] right-curly-bracket[12012,12013] end=12013
```

## parses: tree

```
length 388343, sha256 76c71165421ff4e0
Stylesheet[0,12013]
  rules: QualifiedRule[0,12013] block[12002,12013]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Function[1,5] name="a" name[1,2]
      value: Whitespace[3,4] value=" "
    
…
12002] value="("
      value: Whitespace[12000,12001] value=" "
    declarations: Declaration[12003,12012] name="color" name[12003,12008] value[12009,12012]
      value: Ident[12009,12012] value="red"
```

## prints {"mode":"minify"}: code

```
length 8013, sha256 a651cec9c2a1b20e
.a()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()
…
)()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()(){color:red}
```
