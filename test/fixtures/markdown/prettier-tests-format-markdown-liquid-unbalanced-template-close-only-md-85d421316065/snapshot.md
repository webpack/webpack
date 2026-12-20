## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:paragraph[2,99] enter:chunk-text[2,98] enter:data[2,82] exit:data[2,82] enter:emphasis[82,95] enter:attention-sequence[82,83] exit:attention-sequence[82,83] enter:chunk-text[83,94] enter:data[83,94] exit:data[83,94] exit:chunk-text[83,94] enter:attention-sequence[94,95] exit:attention-sequence[94,95] exit:emphasis[82,95] enter:data[95,98] exit:data[95,98] exit:chunk-text[2,98] exit:paragraph[2,99] end=99
```

## parses: tree

```
Root[0,99]
  children: Paragraph[2,99]
    children[0]: Text[2,82] value="Following brace doesn't   open  so these words    should not be   considered as "
    children[1]: Emphasis[82,95]
      children: Text[83,94] value="liquid node"
    children[2]: Text[95,98] value=" %}"
```

## prints {"mode":"beautify"}: code

```
Following brace doesn't   open  so these words    should not be   considered as *liquid node* %}
```

## prints {"mode":"copy"}: code

```


Following brace doesn't   open  so these words    should not be   considered as *liquid node* %}

```
