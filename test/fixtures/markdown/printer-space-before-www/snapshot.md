## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[3,12] value="> www.a.b"
```

## prints {"mode":"beautify"}: code

```
a
\> www\.a\.b
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a
\> www.a.b
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
a
\> www.a.b
```

## prints {"mode":"copy"}: code

```
a
	> www.a.b

```
