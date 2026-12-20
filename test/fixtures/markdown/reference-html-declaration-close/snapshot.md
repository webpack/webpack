## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] end=21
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
