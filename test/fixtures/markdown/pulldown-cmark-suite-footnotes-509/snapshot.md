## tokenizes: tokens

```
enter:list-unordered[0,40] enter:list-item[0,21] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:chunk-text[10,20] enter:data[10,20] exit:data[10,20] exit:chunk-text[10,20] exit:list-item[0,21] enter:list-item[21,40] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,39] enter:data[23,30] exit:data[23,30] enter:data[30,39] exit:data[30,39] exit:chunk-text[23,39] exit:list-item[21,40] exit:list-unordered[0,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:block-quote[42,82] enter:block-quote-prefix[42,44] exit:block-quote-prefix[42,44] enter:chunk-text[44,49] enter:data[44,49] exit:data[44,49] exit:chunk-text[44,49] enter:block-quote-prefix[50,52] exit:block-quote-prefix[50,52] enter:chunk-text[52,62] enter:data[52,62] exit:data[52,62] exit:chunk-text[52,62] enter:block-quote-prefix[63,65] exit:block-quote-prefix[63,65] enter:chunk-text[65,81] enter:data[65,72] exit:data[65,72] enter:data[72,81] exit:data[72,81] exit:chunk-text[65,81] exit:block-quote[42,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:paragraph[84,170] enter:chunk-text[84,169] enter:data[84,147] exit:data[84,147] enter:data[147,165] exit:data[147,165] enter:data[165,169] exit:data[165,169] exit:chunk-text[84,169] exit:paragraph[84,170] enter:line-ending-blank[170,171] exit:line-ending-blank[170,171] enter:line-ending-blank[171,172] exit:line-ending-blank[171,172] enter:paragraph[172,280] enter:chunk-text[172,279] enter:data[172,255] exit:data[172,255] enter:data[255,273] exit:data[255,273] enter:data[273,279] exit:data[273,279] exit:chunk-text[172,279] exit:paragraph[172,280] enter:line-ending-blank[280,281] exit:line-ending-blank[280,281] enter:block-quote[281,301] enter:block-quote-prefix[281,283] exit:block-quote-prefix[281,283] enter:chunk-text[283,300] enter:data[283,296] exit:data[283,296] enter:data[296,300] exit:data[296,300] exit:chunk-text[283,300] exit:block-quote[281,301] end=301
```

## parses: tree

```
Root[0,301]
  children[0]: List[0,40]
    children[0]: ListItem[0,21]
      children: Paragraph[2,21]
        children[0]: Text[2,7] value="First"
        children[1]: Text[7,8] value="\n"
        children[2]: Text[10,20] value="[^1]: test"
    children[1]: ListItem[21,40]
      children: Paragraph[23,40]
        children: Text[23,39] value="Second [^1] test"
  children[1]: Blockquote[42,82]
    children: Paragraph[44,82]
      children[0]: Text[44,49] value="first"
      children[1]: Text[49,50] value="\n"
      children[2]: Text[52,62] value="[^2]: test"
      children[3]: Text[62,63] value="\n"
      children[4]: Text[65,81] value="Second [^2] test"
  children[2]: Paragraph[84,170]
    children[0]: Text[87,103] value="First   | Second"
    children[1]: Text[103,104] value="\n"
    children[2]: Text[104,126] value="-----------|----------"
    children[3]: Text[126,127] value="\n"
    children[4]: Text[127,146] value="first      | second"
    children[5]: Text[146,147] value="\n"
    children[6]: Text[147,169] value="[^3]: test | test [^3]"
  children[3]: Paragraph[172,280]
    children[0]: Text[172,198] value="|    First   | Second    |"
    children[1]: Text[198,199] value="\n"
    children[2]: Text[199,225] value="|------------|-----------|"
    children[3]: Text[225,226] value="\n"
    children[4]: Text[226,252] value="| first      | second    |"
    children[5]: Text[252,253] value="\n"
    children[6]: Text[253,279] value="| [^4]: test | test [^4] |"
  children[4]: Blockquote[281,301]
    children: Paragraph[283,301]
      children: Text[283,300] value="[^5]: * test [^5]"
```

## prints {"mode":"beautify"}: code

```
* First
  [^1]: test
* Second [^1] test

> first
> [^2]: test
> Second [^2] test

First   | Second
-----------|----------
first      | second
[^3]: test | test [^3]

|    First   | Second    |
|------------|-----------|
| first      | second    |
| [^4]: test | test [^4] |

> [^5]: * test [^5]
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
* First
  [^1]: test
* Second [^1] test

> first
>
> [^2]: test
>     Second [^2] test

| First | Second |
| --- | --- |
| first | second |

[^3]: test | test [^3]

| First | Second |
| --- | --- |
| first | second |
| [^4]: test | test [^4] |

> [^5]: * test [^5]
```

## prints {"mode":"copy"}: code

```
* First
  [^1]: test
* Second [^1] test


> first
> [^2]: test
> Second [^2] test


   First   | Second
-----------|----------
first      | second
[^3]: test | test [^3]


|    First   | Second    |
|------------|-----------|
| first      | second    |
| [^4]: test | test [^4] |

> [^5]: * test [^5]

```
