## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,46] enter:chunk-text[1,45] enter:data[1,45] exit:data[1,45] exit:chunk-text[1,45] exit:paragraph[1,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:setext-heading[47,111] enter:chunk-text[47,98] enter:data[47,98] exit:data[47,98] exit:chunk-text[47,98] enter:setext-heading-line[99,111] exit:setext-heading-line[99,111] exit:setext-heading[47,111] end=111
```

## parses: tree

```
Root[0,111]
  children[0]: Paragraph[1,46]
    children[0]: Text[1,32] value="paragraph before head with hash"
    children[1]: Text[32,33] value="\n"
    children[2]: Text[33,45] value="#how are you"
  children[1]: Heading[47,111] value=1 setext
    children[0]: Text[47,80] value="paragraph before head with equals"
    children[1]: Text[80,81] value="\n"
    children[2]: Text[81,98] value="how are you again"
```

## prints {"mode":"beautify"}: code

```
paragraph before head with hash
#how are you

paragraph before head with equals
how are you again
===
```

## prints {"mode":"copy"}: code

```

paragraph before head with hash
#how are you

paragraph before head with equals
how are you again
===========

```
