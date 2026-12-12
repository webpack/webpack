## tokenizes: tokens

```
enter:list-unordered[0,73] enter:list-item[0,33] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,32] enter:emphasis[2,12] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,11] enter:data[3,11] exit:data[3,11] exit:chunk-text[3,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[2,12] enter:data[12,32] exit:data[12,32] exit:chunk-text[2,32] exit:list-item[0,33] enter:list-item[33,73] enter:list-item-prefix[33,34] enter:list-item-marker[33,34] exit:list-item-marker[33,34] exit:list-item-prefix[33,34] enter:chunk-text[35,72] enter:emphasis[35,46] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,45] enter:data[36,45] exit:data[36,45] exit:chunk-text[36,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[35,46] enter:data[46,72] exit:data[46,72] exit:chunk-text[35,72] exit:list-item[33,73] exit:list-unordered[0,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,88] enter:chunk-text[74,87] enter:data[74,78] exit:data[74,78] enter:emphasis[78,83] enter:attention-sequence[78,79] exit:attention-sequence[78,79] enter:chunk-text[79,82] enter:data[79,82] exit:data[79,82] exit:chunk-text[79,82] enter:attention-sequence[82,83] exit:attention-sequence[82,83] exit:emphasis[78,83] enter:data[83,87] exit:data[83,87] exit:chunk-text[74,87] exit:paragraph[74,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:paragraph[89,103] enter:chunk-text[89,102] enter:data[89,93] exit:data[89,93] enter:emphasis[93,98] enter:attention-sequence[93,94] exit:attention-sequence[93,94] enter:chunk-text[94,97] enter:data[94,97] exit:data[94,97] exit:chunk-text[94,97] enter:attention-sequence[97,98] exit:attention-sequence[97,98] exit:emphasis[93,98] enter:data[98,102] exit:data[98,102] exit:chunk-text[89,102] exit:paragraph[89,103] end=103
```

## parses: tree

```
Root[0,103]
  children[0]: List[0,73]
    children[0]: ListItem[0,33]
      children: Paragraph[2,33]
        children[0]: Emphasis[2,12] underscore
          children: Text[3,11] value="REPORTED"
        children[1]: Text[12,32] value=" — message received;"
    children[1]: ListItem[33,73]
      children: Paragraph[35,73]
        children[0]: Emphasis[35,46] underscore
          children: Text[36,45] value="NEEDSINFO"
        children[1]: Text[46,72] value=" — additional info needed;"
  children[1]: Paragraph[74,88]
    children[0]: Text[74,78] value="foo "
    children[1]: Emphasis[78,83] underscore
      children: Text[79,82] value="bar"
    children[2]: Text[83,87] value=" baz"
  children[2]: Paragraph[89,103]
    children[0]: Text[89,93] value="foo "
    children[1]: Emphasis[93,98] underscore
      children: Text[94,97] value="bar"
    children[2]: Text[98,102] value=" baz"
```

## prints {"mode":"beautify"}: code

```
- _REPORTED_ — message received;
- _NEEDSINFO_ — additional info needed;

foo _bar_ baz

foo _bar_ baz
```

## prints {"mode":"copy"}: code

```
- _REPORTED_ — message received;
- _NEEDSINFO_ — additional info needed;

foo _bar_ baz

foo _bar_ baz

```
