## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:data[0,35] exit:data[0,35] exit:chunk-text[0,35] exit:paragraph[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Definition[0,36] name="alpha" value="alpha" url[9,27] title[29,34]
```

## prints {"mode":"beautify"}: code

```
[alpha]: http://example.com "title"
```

## prints {"mode":"copy"}: code

```
[alpha]: http://example.com "title"

```
