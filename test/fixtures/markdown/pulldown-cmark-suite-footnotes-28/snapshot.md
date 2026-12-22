## tokenizes: tokens

```
enter:block-quote[0,149] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,36] enter:data[2,36] exit:data[2,36] exit:chunk-text[2,36] enter:block-quote-prefix[37,39] exit:block-quote-prefix[37,39] enter:chunk-text[39,84] enter:data[39,72] exit:data[39,72] enter:data[72,84] exit:data[72,84] exit:chunk-text[39,84] enter:block-quote-prefix[85,86] exit:block-quote-prefix[85,86] enter:block-quote-prefix[87,89] exit:block-quote-prefix[87,89] enter:chunk-text[89,148] enter:data[89,103] exit:data[89,103] enter:autolink[103,148] enter:autolink-protocol[104,147] exit:autolink-protocol[104,147] exit:autolink[103,148] exit:chunk-text[89,148] exit:block-quote[0,149] end=149
```

## parses: tree

```
Root[0,149]
  children: Blockquote[0,149]
    children[0]: Paragraph[2,85]
      children[0]: Text[2,35] value="This is the song that never ends."
      children[1]: Break[35,37]
      children[2]: Text[39,72] value="Yes it goes on and on my friends."
      children[3]: LinkReference[72,84] name="^lambchops" value="^lambchops"
        children: Text[73,83] value="^lambchops"
    children[1]: Definition[89,149] name="^lambchops" value="^lambchops" url[104,147]
```

## prints {"mode":"beautify"}: code

```
> This is the song that never ends.\
> Yes it goes on and on my friends.[^lambchops]
>
> [^lambchops]: https://www.youtube.com/watch?v=0U2zJOryHKQ
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> This is the song that never ends.\
> Yes it goes on and on my friends.[^lambchops]
>
> [^lambchops]: <https://www.youtube.com/watch?v=0U2zJOryHKQ>
```

## prints {"mode":"copy"}: code

```
> This is the song that never ends.\
> Yes it goes on and on my friends.[^lambchops]
>
> [^lambchops]: <https://www.youtube.com/watch?v=0U2zJOryHKQ>

```
