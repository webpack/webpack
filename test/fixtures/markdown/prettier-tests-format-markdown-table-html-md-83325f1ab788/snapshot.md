## tokenizes: tokens

```
enter:paragraph[0,199] enter:chunk-text[0,198] enter:data[0,76] exit:data[0,76] enter:code-text[76,84] enter:code-text-sequence[76,77] exit:code-text-sequence[76,77] enter:code-text-data[77,83] exit:code-text-data[77,83] enter:code-text-sequence[83,84] exit:code-text-sequence[83,84] exit:code-text[76,84] enter:data[84,198] exit:data[84,198] exit:chunk-text[0,198] exit:paragraph[0,199] end=199
```

## parses: tree

```
Root[0,199]
  children: Paragraph[0,199]
    children[0]: Text[0,76] value="Default | CLI Override | API Override\n--------|--------------|-------------\n"
    children[1]: InlineCode[76,84] value="\"none\""
    children[2]: Text[84,87] value=" | "
    children[3]: Html[87,93] value="<code>"
    children[4]: Text[93,115] value="--trailing-comma <none"
    children[5]: Text[115,121] value="|"
    children[6]: Text[121,124] value="es5"
    children[7]: Text[124,130] value="|"
    children[8]: Text[130,134] value="all>"
    children[9]: Html[134,141] value="</code>"
    children[10]: Text[141,144] value=" | "
    children[11]: Html[144,150] value="<code>"
    children[12]: Text[150,171] value="trailingComma: \"<none"
    children[13]: Text[171,177] value="|"
    children[14]: Text[177,180] value="es5"
    children[15]: Text[180,186] value="|"
    children[16]: Text[186,191] value="all>\""
    children[17]: Html[191,198] value="</code>"
```

## prints {"mode":"beautify"}: code

```
Default | CLI Override | API Override
--------|--------------|-------------
`"none"` | <code>--trailing-comma <none&#124;es5&#124;all></code> | <code>trailingComma: "<none&#124;es5&#124;all>"</code>
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| Default | CLI Override | API Override |
| --- | --- | --- |
| \`\"none\"\` | \<code\>\-\-trailing\-comma \<none\|es5\|all\>\<\/code\> | \<code\>trailingComma\: \"\<none\|es5\|all\>\"\<\/code\> |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| Default | CLI Override | API Override |
| --- | --- | --- |
| \`\"none\"\` | \<code\>\-\-trailing\-comma \<none\|es5\|all\>\<\/code\> | \<code\>trailingComma\: \"\<none\|es5\|all\>\"\<\/code\> |
```
