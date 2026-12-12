## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,1] exit:data[0,1] enter:data[1,8] exit:data[1,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children: Text[0,8] value="![hello]"
```

## prints {"mode":"beautify"}: code

```
![hello]
```

## prints {"mode":"copy"}: code

```
![hello]

```
