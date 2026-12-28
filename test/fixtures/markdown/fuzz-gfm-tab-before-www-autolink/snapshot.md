## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Text[0,11] value="---\twww.a.b"
```

## prints {"mode":"beautify"}: code

```
---	www.a.b
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
\-\-\-	www.a.b
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
\-\-\-	www.a.b
```
