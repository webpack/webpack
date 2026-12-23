## tokenizes: tokens

```
enter:block-quote[0,14] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:block-quote[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Blockquote[0,14]
    children[0]: Definition[2,10] name="^a" value="^a" url[8,9]
    children[1]: Paragraph[11,14]
      children: Text[12,13] value="y"
```

## prints {"mode":"beautify"}: code

```
> [^a]: x
>
> y
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> [^a]: x
>     y
```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["FootnoteDefinition","Text"],"fields":["value","source"],"exit":false,"at":[{"type":"Text","source":"x","do":"replaceText","args":["z"]},{"type":"Text","source":"y","do":"replaceText","args":["z"]}]}}: code

```
>	[^a]: z
>	z

```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["FootnoteDefinition","Text"],"fields":["value","source"],"exit":false,"at":[{"type":"Text","source":"x","do":"replaceText","args":["z"]},{"type":"Text","source":"y","do":"replaceText","args":["z"]}]}}: visits

```
FootnoteDefinition[2,14] value="a" source="[^a]: x\n>\ty\n"
Text[8,9] value="x" source="x" !replaceText
Text[9,10] value="\n" source="\n"
Text[12,13] value="y" source="y" !replaceText
```

## prints {"mode":"copy"}: code

```
>	[^a]: x
>	y

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,14]
  children: Blockquote[0,14]
    children: FootnoteDefinition[2,14] name="a" value="a"
      children: Paragraph[8,14]
        children[0]: Text[8,9] value="x"
        children[1]: Text[9,10] value="\n"
        children[2]: Text[12,13] value="y"
```
