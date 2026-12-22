## tokenizes: tokens

```
enter:html-flow[0,16] exit:html-flow[0,16] enter:paragraph[16,21] enter:chunk-text[16,20] enter:data[16,20] exit:data[16,20] exit:chunk-text[16,20] exit:paragraph[16,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Html[0,16] value="<!DOCTYPE html>\n"
  children[1]: Paragraph[16,21]
    children: Text[16,20] value="text"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html>

text

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
text

```
