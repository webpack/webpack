## tokenizes: tokens

```
enter:paragraph[0,79] enter:chunk-text[0,78] enter:data[0,5] exit:data[0,5] enter:data[5,6] exit:data[5,6] enter:data[6,12] exit:data[6,12] enter:data[12,78] exit:data[12,78] exit:chunk-text[0,78] exit:paragraph[0,79] end=79
```

## parses: tree

```
Root[0,79]
  children: Paragraph[0,79]
    children: Text[0,78] value="foo <![CDATA[ xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ]>"
```

## prints {"mode":"beautify"}: code

```
foo <![CDATA[ xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ]>
```

## prints {"mode":"copy"}: code

```
foo <![CDATA[ xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ]>

```
