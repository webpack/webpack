## tokenizes: tokens

```
enter:paragraph[0,324] enter:chunk-text[0,323] enter:emphasis[0,323] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,322] enter:data[1,322] exit:data[1,322] exit:chunk-text[1,322] enter:attention-sequence[322,323] exit:attention-sequence[322,323] exit:emphasis[0,323] exit:chunk-text[0,323] exit:paragraph[0,324] end=324
```

## parses: tree

```
length 428, sha256 fad3a2439ba59be4
Root[0,324]
  children: Paragraph[0,324]
    children: Emphasis[0,323]
      children: Text[1,322] value="<!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!--
…
-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- x"
```

## prints {"mode":"beautify"}: code

```
*<!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- <!-- x*
```
