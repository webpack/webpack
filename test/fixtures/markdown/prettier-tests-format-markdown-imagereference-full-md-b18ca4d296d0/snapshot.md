## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,1] exit:data[0,1] enter:data[1,8] exit:data[1,8] enter:data[8,15] exit:data[8,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children: Text[0,15] value="![hello][world]"
```

## prints {"mode":"beautify"}: code

```
![hello][world]
```

## prints {"mode":"copy"}: code

```
![hello][world]

```
