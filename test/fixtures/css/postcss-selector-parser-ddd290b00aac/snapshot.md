## tokenizes: tokens

```
length 409915, sha256 72f20aac28b94aaa
delim[0,1] function[1,3|1,2] whitespace[3,4] right-parenthesis[4,5] delim[5,6] function[6,8|6,7] whitespace[8,9] right-parenthesis[9,10] delim[10,11] function[11,13|11,12] whitespace[13,14] right-pare
…
|19996,19997] whitespace[19998,19999] right-parenthesis[19999,20000] left-curly-bracket[20000,20001] ident[20001,20006] colon[20006,20007] ident[20007,20010] right-curly-bracket[20010,20011] end=20011
```

## parses: tree

```
length 633325, sha256 54681c3263d75c35
Stylesheet[0,20011]
  rules: QualifiedRule[0,20011] block[20000,20011]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Function[1,5] name="a" name[1,2]
      value: Whitespace[3,4] value=" "
    
…
ame[19996,19997]
      value: Whitespace[19998,19999] value=" "
    declarations: Declaration[20001,20010] name="color" name[20001,20006] value[20007,20010]
      value: Ident[20007,20010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 16018, sha256 edc8f5531984c4a5
.a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a()
…
().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a() {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 16011, sha256 337c303b6be96c96
.a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a()
…
).a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a().a(){color:red}
```

## prints {"mode":"copy"}: code

```
length 20011, sha256 d070fd552eaf30d5
.a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( )
…
a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ).a( ){color:red}
```
