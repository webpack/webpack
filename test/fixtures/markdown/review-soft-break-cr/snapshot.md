## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[4,6] exit:block-quote-prefix[4,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:block-quote[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Blockquote[0,8]
    children: Paragraph[2,8]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
> a\r> b
```

## prints {"mode":"copy","visit":{"types":["Text"],"fields":["value","source"],"exit":false,"at":[{"type":"Text","source":"\r","do":"replaceText","args":["\r"]}]}}: code

```
> a\r> b\r
```

## prints {"mode":"copy","visit":{"types":["Text"],"fields":["value","source"],"exit":false,"at":[{"type":"Text","source":"\r","do":"replaceText","args":["\r"]}]}}: visits

```
Text[2,3] value="a" source="a"
Text[3,4] value="\n" source="\r" !replaceText
Text[6,7] value="b" source="b"
```

## prints {"mode":"copy"}: code

```
> a\r> b\r
```
