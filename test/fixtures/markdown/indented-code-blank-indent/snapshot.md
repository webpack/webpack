## tokenizes: tokens

```
enter:code-indented[0,18] exit:code-indented[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Code[0,18] value="a\n \nb\n" indented
```

## prints {"mode":"minify"}: code

```
    a
     
    b
```

## prints {"mode":"beautify"}: code

```
    a
     
    b
```
