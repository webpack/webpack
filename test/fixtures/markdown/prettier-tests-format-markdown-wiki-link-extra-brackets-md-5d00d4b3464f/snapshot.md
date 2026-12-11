## tokenizes: tokens

```
enter:paragraph[0,96] enter:chunk-text[0,95] enter:data[0,75] exit:data[0,75] enter:data[75,76] exit:data[75,76] enter:data[76,77] exit:data[76,77] enter:data[77,95] exit:data[77,95] exit:chunk-text[0,95] exit:paragraph[0,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] end=97
```

## parses: tree

```
Root[0,97]
  children: Paragraph[0,96]
    children: Text[0,95] value="A very long line of markdown with additional brackets as it wraps over the [[[end like this]]]."
```

## prints {"mode":"beautify"}: code

```
A very long line of markdown with additional brackets as it wraps over the [[[end like this]]].
```

## prints {"mode":"copy"}: code

```
A very long line of markdown with additional brackets as it wraps over the [[[end like this]]].


```
