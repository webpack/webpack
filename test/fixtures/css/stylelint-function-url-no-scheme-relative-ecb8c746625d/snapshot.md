## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,98|27,97] right-parenthesis[98,99] semicolon[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,99] name="background-image" name[4,20] value[22,99]
      value: Function[22,99] name="url" name[22,25]
        value: String[26,98] value="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=" value[27,97]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(
    "data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs="
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='); }
```
