## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-ordered[21,114] enter:list-item[21,114] enter:list-item-prefix[24,26] enter:list-item-value[24,25] exit:list-item-value[24,25] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[24,26] enter:chunk-text[28,39] enter:data[28,39] exit:data[28,39] exit:chunk-text[28,39] enter:chunk-text[47,62] enter:data[47,62] exit:data[47,62] exit:chunk-text[47,62] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:chunk-text[71,88] enter:data[71,88] exit:data[71,88] exit:chunk-text[71,88] enter:line-ending-blank[89,90] exit:line-ending-blank[89,90] enter:chunk-text[97,113] enter:data[97,113] exit:data[97,113] exit:chunk-text[97,113] exit:list-item[21,114] exit:list-ordered[21,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:code-indented[116,148] exit:code-indented[116,148] end=148
```

## parses: tree

```
Root[0,148]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="www.commonmark.org"
  children[1]: List[21,114] value=1 ordered
    children: ListItem[21,114] spread
      children[0]: Paragraph[28,63]
        children[0]: Text[28,39] value="A paragraph"
        children[1]: Text[39,40] value="\n"
        children[2]: Text[47,62] value="with two lines."
      children[1]: Code[71,89] value="indented code\n" indented
      children[2]: Blockquote[97,114]
        children: Paragraph[99,114]
          children: Text[99,113] value="A block quote."
  children[2]: Code[116,148] value="> # Foo\n> bar\n> baz\n" indented
```

## prints {"mode":"beautify"}: code

````
www.commonmark.org

1. A paragraph
   with two lines.
   
       indented code
   
   > A block quote.

```
> # Foo
> bar
> baz
```
````

## prints {"mode":"copy"}: code

```
www.commonmark.org


   1.  A paragraph
       with two lines.

           indented code

       > A block quote.


    > # Foo
    > bar
    > baz

```
