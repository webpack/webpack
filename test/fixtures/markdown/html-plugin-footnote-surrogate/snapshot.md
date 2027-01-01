## tokenizes: tokens

```
length 569, sha256 f1321a5703da528b
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,3] exit:data[0,3] enter:data[3,17] exit:data[3,17] enter:data[17,24] exit:data[17,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-en
…
6,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,58] enter:chunk-text[42,57] enter:data[42,57] exit:data[42,57] exit:chunk-text[42,57] exit:paragraph[42,58] end=58
```

## parses: tree

```
length 531, sha256 0be5047453992b12
Root[0,58]
  children[0]: Paragraph[0,25]
    children[0]: Text[0,3] value="One"
    children[1]: LinkReference[3,9] name="^a\ud800b" value="^a\ud800b"
      children: Text[4,8] value="^a\ud800b"
    
…
 value="^a�b"
    children[4]: Text[23,24] value="."
  children[1]: Definition[26,41] name="^a\ud800b" value="^a\ud800b" url[34,40]
  children[2]: Definition[42,58] name="^a�b" value="^a�b" url[50,57]
```

## prints {"mode":"beautify"}: code

```
One[^a\ud800b] and two[^a�b].

[^a\ud800b]: First.

[^a�b]: Second.
```

## prints {"mode":"copy"}: code

```
One[^a\ud800b] and two[^a�b].

[^a\ud800b]: First.

[^a�b]: Second.

```
