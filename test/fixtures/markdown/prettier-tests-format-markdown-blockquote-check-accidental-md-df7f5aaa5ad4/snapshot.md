## tokenizes: tokens

```
enter:paragraph[0,101] enter:chunk-text[0,100] enter:data[0,100] exit:data[0,100] exit:chunk-text[0,100] exit:paragraph[0,101] end=101
```

## parses: tree

```
Root[0,101]
  children: Paragraph[0,101]
    children: Text[0,100] value="long long long long long long long long long long long long long long long > > > > this is not quote"
```

## prints {"mode":"beautify"}: code

```
long long long long long long long long long long long long long long long > > > > this is not quote
```

## prints {"mode":"copy"}: code

```
long long long long long long long long long long long long long long long > > > > this is not quote

```
