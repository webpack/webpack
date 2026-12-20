## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:data[0,1] exit:data[0,1] enter:data[1,61] exit:data[1,61] exit:chunk-text[0,61] exit:paragraph[0,62] end=62
```

## parses: tree

```
Root[0,62]
  children: Paragraph[0,62]
    children: Text[0,61] value="[[ Here is a link with leading and trailing whitespace.    ]]"
```

## prints {"mode":"beautify"}: code

```
[[ Here is a link with leading and trailing whitespace.    ]]
```

## prints {"mode":"copy"}: code

```
[[ Here is a link with leading and trailing whitespace.    ]]

```
