## tokenizes: tokens

```
enter:paragraph[0,95] enter:chunk-text[0,94] enter:data[0,71] exit:data[0,71] enter:data[71,72] exit:data[71,72] enter:data[72,73] exit:data[72,73] enter:data[73,94] exit:data[73,94] exit:chunk-text[0,94] exit:paragraph[0,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] end=96
```

## parses: tree

```
Root[0,96]
  children: Paragraph[0,95]
    children: Text[0,94] value="A very long line of markdown with additional brackets as it wraps over [[[the end like this]]."
```

## prints {"mode":"beautify"}: code

```
A very long line of markdown with additional brackets as it wraps over [[[the end like this]].
```

## prints {"mode":"copy"}: code

```
A very long line of markdown with additional brackets as it wraps over [[[the end like this]].


```
