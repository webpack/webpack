## tokenizes: tokens

```
enter:paragraph[0,96] enter:chunk-text[0,95] enter:data[0,95] exit:data[0,95] exit:chunk-text[0,95] exit:paragraph[0,96] end=96
```

## parses: tree

```
Root[0,96]
  children: Paragraph[0,96]
    children: Text[0,95] value="This is a long long long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
This is a long long long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"copy"}: code

```
This is a long long long long long long long long long long long long long long long paragraph.

```
