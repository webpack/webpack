## tokenizes: tokens

```
enter:paragraph[0,526] enter:chunk-text[0,525] enter:emphasis[0,525] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,524] enter:data[1,524] exit:data[1,524] exit:chunk-text[1,524] enter:attention-sequence[524,525] exit:attention-sequence[524,525] exit:emphasis[0,525] exit:chunk-text[0,525] exit:paragraph[0,526] end=526
```

## parses: tree

```
length 710, sha256 e3b1ea3e04b0089a
Root[0,526]
  children: Paragraph[0,526]
    children: Emphasis[0,525]
      children[0]: Text[1,5] value="line"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[6,524] value="text <a <
…
-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- x"
```

## prints {"mode":"beautify"}: code

```
length 525, sha256 d5af40275dec42a7
*line
text <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a 
…
-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- x*
```

## prints {"mode":"copy"}: code

```
length 526, sha256 bd5f5e89394d994d
*line
text <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a 
…
- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- x*

```
