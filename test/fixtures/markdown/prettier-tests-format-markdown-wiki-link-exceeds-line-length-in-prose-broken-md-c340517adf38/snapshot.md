## tokenizes: tokens

```
enter:paragraph[0,164] enter:chunk-text[0,163] enter:data[0,70] exit:data[0,70] enter:data[70,71] exit:data[70,71] enter:data[71,163] exit:data[71,163] exit:chunk-text[0,163] exit:paragraph[0,164] end=164
```

## parses: tree

```
Root[0,164]
  children: Paragraph[0,164]
    children[0]: Text[0,102] value="I have some markdown prose here, with a horrible run-on sentence that [[makes little sense at all as I"
    children[1]: Text[102,103] value="\n"
    children[2]: Text[103,163] value="continue it into an obscenely long wiki-style link thingy]]."
```

## prints {"mode":"beautify"}: code

```
I have some markdown prose here, with a horrible run-on sentence that [[makes little sense at all as I
continue it into an obscenely long wiki-style link thingy]].
```

## prints {"mode":"copy"}: code

```
I have some markdown prose here, with a horrible run-on sentence that [[makes little sense at all as I
continue it into an obscenely long wiki-style link thingy]].

```
