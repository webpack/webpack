## tokenizes: tokens

```
enter:block-quote[0,22] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,10] enter:data[1,3] exit:data[1,3] enter:data[3,10] exit:data[3,10] exit:chunk-text[1,10] enter:chunk-text[11,21] enter:data[11,21] exit:data[11,21] exit:chunk-text[11,21] exit:block-quote[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Blockquote[0,22]
    children: Blockquote[1,22]
      children[0]: Definition[3,11] name="r" value="r" url[8,10]
      children[1]: Paragraph[11,22]
        children: Text[15,21] value=">> bar"
```

## prints {"mode":"beautify"}: code

```
> > [r]: /u
> >
> > \>\> bar
```

## prints {"mode":"copy"}: code

```
>> [r]: /u
    >> bar

```
