## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,30|14,29] string[30,835|31,834] function[835,837|835,836] right-parenthesis[837,838] comma[838,839] ident[839,842] comma[842,843] ident[843,847] right-parenthesis[847,848] right-curly-bracket[848,849] end=849
```

## parses: tree

```
length 1374, sha256 5f0208343a05c4ac
Stylesheet[0,849]
  rules: QualifiedRule[0,849] block[2,849]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,848] name="background" name[3,13]
…
 name="f" name[835,836]
        value[2]: Comma[838,839] value=","
        value[3]: Ident[839,842] value="red"
        value[4]: Comma[842,843] value=","
        value[5]: Ident[843,847] value="blue"
```

## prints {"mode":"beautify"}: code

```
length 856, sha256 88595c5e579ea6e0
.a {
  background: radial-gradient("a                                                                                                                                                                   
…
                                                                                                                                                                                       "f(),red,blue);
}
```

## prints {"mode":"minify"}: code

```
length 849, sha256 2ace6f44a3edae07
.a{background:radial-gradient("a                                                                                                                                                                        
…
                                                                                                                                                                                         "f(),red,blue)}
```

## prints {"mode":"copy"}: code

```
length 849, sha256 2ace6f44a3edae07
.a{background:radial-gradient("a                                                                                                                                                                        
…
                                                                                                                                                                                         "f(),red,blue)}
```
