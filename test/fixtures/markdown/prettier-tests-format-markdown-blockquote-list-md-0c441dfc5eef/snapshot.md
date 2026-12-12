## tokenizes: tokens

```
enter:block-quote[0,184] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,17] enter:data[2,17] exit:data[2,17] exit:chunk-text[2,17] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,41] enter:data[20,41] exit:data[20,41] exit:chunk-text[20,41] enter:block-quote-prefix[42,44] exit:block-quote-prefix[42,44] enter:chunk-text[44,64] enter:data[44,64] exit:data[44,64] exit:chunk-text[44,64] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,89] enter:data[67,89] exit:data[67,89] exit:chunk-text[67,89] enter:block-quote-prefix[90,92] exit:block-quote-prefix[90,92] enter:chunk-text[92,117] enter:data[92,117] exit:data[92,117] exit:chunk-text[92,117] enter:block-quote-prefix[118,120] exit:block-quote-prefix[118,120] enter:chunk-text[120,155] enter:data[120,155] exit:data[120,155] exit:chunk-text[120,155] enter:block-quote-prefix[156,158] exit:block-quote-prefix[156,158] enter:chunk-text[158,183] enter:data[158,183] exit:data[158,183] exit:chunk-text[158,183] exit:block-quote[0,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:list-unordered[185,401] enter:list-item[185,348] enter:list-item-prefix[185,186] enter:list-item-marker[185,186] exit:list-item-marker[185,186] exit:list-item-prefix[185,186] enter:chunk-text[187,202] enter:data[187,202] exit:data[187,202] exit:chunk-text[187,202] enter:chunk-text[205,226] enter:data[205,226] exit:data[205,226] exit:chunk-text[205,226] enter:chunk-text[229,259] enter:data[229,259] exit:data[229,259] exit:chunk-text[229,259] enter:chunk-text[262,303] enter:data[262,303] exit:data[262,303] exit:chunk-text[262,303] enter:chunk-text[306,331] enter:data[306,331] exit:data[306,331] exit:chunk-text[306,331] enter:list-unordered[334,348] enter:list-item[334,348] enter:list-item-prefix[334,335] enter:list-item-marker[334,335] exit:list-item-marker[334,335] exit:list-item-prefix[334,335] enter:chunk-text[336,347] enter:data[336,347] exit:data[336,347] exit:chunk-text[336,347] exit:list-item[334,348] exit:list-unordered[334,348] exit:list-item[185,348] enter:line-ending-blank[348,349] exit:line-ending-blank[348,349] enter:list-item[349,401] enter:list-item-prefix[349,350] enter:list-item-marker[349,350] exit:list-item-marker[349,350] exit:list-item-prefix[349,350] enter:chunk-text[353,368] enter:data[353,368] exit:data[353,368] exit:chunk-text[353,368] enter:chunk-text[370,400] enter:data[370,400] exit:data[370,400] exit:chunk-text[370,400] exit:list-item[349,401] exit:list-unordered[185,401] end=401
```

## parses: tree

```
Root[0,401]
  children[0]: Blockquote[0,184]
    children: List[2,184]
      children: ListItem[2,184]
        children[0]: Paragraph[4,42]
          children[0]: Text[4,17] value="list in quote"
          children[1]: Text[17,18] value="\n"
          children[2]: Text[22,41] value="with multiple lines"
        children[1]: List[46,184]
          children[0]: ListItem[46,65]
            children: Paragraph[48,65]
              children: Text[48,64] value="nested list item"
          children[1]: ListItem[69,184]
            children[0]: Paragraph[71,118]
              children[0]: Text[71,89] value="nested list item 2"
              children[1]: Text[89,90] value="\n"
              children[2]: Text[96,117] value="across multiple lines"
            children[1]: Blockquote[124,184]
              children: Paragraph[126,184]
                children[0]: Text[126,155] value="quote in nested list in quote"
                children[1]: Text[155,156] value="\n"
                children[2]: Text[164,183] value="with multiple lines"
  children[1]: List[185,401] spread
    children[0]: ListItem[185,348]
      children[0]: Blockquote[187,332]
        children[0]: Paragraph[189,227]
          children[0]: Text[189,202] value="quote in list"
          children[1]: Text[202,203] value="\n"
          children[2]: Text[207,226] value="with multiple lines"
        children[1]: List[231,332]
          children: ListItem[231,332]
            children[0]: Paragraph[233,260]
              children: Text[233,259] value="list item in quote in list"
            children[1]: Blockquote[266,332]
              children: Paragraph[268,332]
                children[0]: Text[268,303] value="quote in list item in quote in list"
                children[1]: Text[303,304] value="\n"
                children[2]: Text[312,331] value="with multiple lines"
      children[1]: List[334,348]
        children: ListItem[334,348]
          children: Paragraph[336,348]
            children: Text[336,347] value="nested list"
    children[1]: ListItem[349,401]
      children: Blockquote[353,401]
        children: Paragraph[355,401]
          children[0]: Text[355,368] value="quote in list"
          children[1]: Text[368,369] value="\n"
          children[2]: Text[372,400] value="this line is indented by tab"
```

## prints {"mode":"beautify"}: code

```
> - list in quote
>   with multiple lines
>   - nested list item
>   - nested list item 2
>     across multiple lines
>     > quote in nested list in quote
>     > with multiple lines

- > quote in list
  > with multiple lines
  >
  > - list item in quote in list
  >   > quote in list item in quote in list
  >   > with multiple lines
  - nested list

- > quote in list
  > this line is indented by tab
```

## prints {"mode":"copy"}: code

```
> - list in quote
>   with multiple lines
>   - nested list item
>   - nested list item 2
>     across multiple lines
>     > quote in nested list in quote
>     > with multiple lines

- > quote in list
  > with multiple lines
  > - list item in quote in list
  >   > quote in list item in quote in list
  >   > with multiple lines
  - nested list

-   > quote in list
	> this line is indented by tab

```
