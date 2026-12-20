## tokenizes: tokens

```
enter:paragraph[0,42] enter:chunk-text[0,41] enter:data[0,41] exit:data[0,41] exit:chunk-text[0,41] exit:paragraph[0,42] end=42
```

## parses: tree

```
Root[0,42]
  children: Definition[0,42] name="alpha" value="alpha" url[10,32] title[35,40]
```

## prints {"mode":"beautify"}: code

```
[alpha]: <http://example.com 123> "title"
```

## prints {"mode":"copy"}: code

```
[alpha]: <http://example.com 123> "title"

```
