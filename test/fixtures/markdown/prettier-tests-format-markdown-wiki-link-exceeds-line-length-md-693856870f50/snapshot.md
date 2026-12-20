## tokenizes: tokens

```
enter:paragraph[0,100] enter:chunk-text[0,99] enter:data[0,1] exit:data[0,1] enter:data[1,99] exit:data[1,99] exit:chunk-text[0,99] exit:paragraph[0,100] end=100
```

## parses: tree

```
Root[0,100]
  children: Paragraph[0,100]
    children: Text[0,99] value="[[Here is an incredibly long wiki-style link that overflows the standard wrap width for markdown]]."
```

## prints {"mode":"beautify"}: code

```
[[Here is an incredibly long wiki-style link that overflows the standard wrap width for markdown]].
```

## prints {"mode":"copy"}: code

```
[[Here is an incredibly long wiki-style link that overflows the standard wrap width for markdown]].

```
