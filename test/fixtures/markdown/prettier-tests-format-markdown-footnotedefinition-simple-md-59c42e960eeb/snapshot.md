## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Definition[0,16] name="^hello" value="^hello" url[10,15]
```

## prints {"mode":"beautify"}: code

```
[^hello]: world
```

## prints {"mode":"copy"}: code

```
[^hello]: world

```
