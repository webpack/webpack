## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,11] exit:data[0,11] enter:html-text[11,14] exit:html-text[11,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,22] enter:chunk-text[16,21] enter:data[16,17] exit:data[16,17] enter:data[17,21] exit:data[17,21] exit:chunk-text[16,21] exit:paragraph[16,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Definition[0,15] name="^a" value="^a" url[12,13]
  children[1]: Paragraph[16,22]
    children[0]: Text[16,17] value="b"
    children[1]: LinkReference[17,21] name="^a" value="^a"
      children: Text[18,20] value="^a"
```

## prints {"mode":"beautify"}: code

```
[^a]: a

b[^a]
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^a]:
     <a>

b[^a]

```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[^a]:
     <a>

b[^a]

```

## prints {"mode":"copy"}: code

```
[^a]:
     <a>

b[^a]

```
