## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children[0]: Text[0,11] value="\\http://a.b"
    children[1]: Text[11,16] value="&"
```

## prints {"mode":"beautify"}: code

```
\http://a.b&amp;
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
\\[http://a.b](http://a.b)&amp;
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
\\[http://a.b](http://a.b)&amp;
```

## prints {"mode":"copy"}: code

```
\http://a.b&amp;

```
