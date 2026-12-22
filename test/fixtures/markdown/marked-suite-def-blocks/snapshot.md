## tokenizes: tokens

```
enter:block-quote[0,21] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,20] enter:data[10,20] exit:data[10,20] exit:chunk-text[10,20] exit:block-quote[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:thematic-break[22,28] exit:thematic-break[22,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:block-quote[29,48] enter:block-quote-prefix[29,31] exit:block-quote-prefix[29,31] enter:chunk-text[31,36] enter:data[31,36] exit:data[31,36] exit:chunk-text[31,36] enter:chunk-text[37,47] enter:data[37,47] exit:data[37,47] exit:chunk-text[37,47] exit:block-quote[29,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:list-unordered[50,92] enter:list-item[50,58] enter:list-item-prefix[50,51] enter:list-item-marker[50,51] exit:list-item-marker[50,51] exit:list-item-prefix[50,51] enter:chunk-text[52,57] enter:data[52,57] exit:data[52,57] exit:chunk-text[52,57] exit:list-item[50,58] enter:list-item[58,71] enter:list-item-prefix[58,59] enter:list-item-marker[58,59] exit:list-item-marker[58,59] exit:list-item-prefix[58,59] enter:chunk-text[60,70] enter:data[60,70] exit:data[60,70] exit:chunk-text[60,70] exit:list-item[58,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:list-item[73,92] enter:list-item-prefix[73,74] enter:list-item-marker[73,74] exit:list-item-marker[73,74] exit:list-item-prefix[73,74] enter:chunk-text[75,80] enter:data[75,80] exit:data[75,80] exit:chunk-text[75,80] enter:chunk-text[81,91] enter:data[81,91] exit:data[81,91] exit:chunk-text[81,91] exit:list-item[73,92] exit:list-unordered[50,92] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:block-quote[94,121] enter:block-quote-prefix[94,96] exit:block-quote-prefix[94,96] enter:chunk-text[96,99] enter:data[96,99] exit:data[96,99] exit:chunk-text[96,99] enter:block-quote-prefix[100,102] exit:block-quote-prefix[100,102] enter:chunk-text[102,105] enter:data[102,105] exit:data[102,105] exit:chunk-text[102,105] enter:chunk-text[106,114] enter:data[106,114] exit:data[106,114] exit:chunk-text[106,114] enter:block-quote-prefix[115,117] exit:block-quote-prefix[115,117] enter:chunk-text[117,120] enter:data[117,120] exit:data[117,120] exit:chunk-text[117,120] exit:block-quote[94,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: Blockquote[0,21]
    children: Paragraph[2,21]
      children[0]: Text[2,7] value="hello"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[10,20] value="[1]: hello"
  children[1]: ThematicBreak[22,28]
  children[2]: Blockquote[29,48]
    children: Paragraph[31,48]
      children[0]: Text[31,36] value="hello"
      children[1]: Text[36,37] value="\n"
      children[2]: Text[37,47] value="[2]: hello"
  children[3]: List[50,92] spread
    children[0]: ListItem[50,58]
      children: Paragraph[52,58]
        children: Text[52,57] value="hello"
    children[1]: ListItem[58,71]
      children: Definition[60,71] name="3" value="3" url[65,70]
    children[2]: ListItem[73,92]
      children: Paragraph[75,92]
        children[0]: Text[75,80] value="hello"
        children[1]: Text[80,81] value="\n"
        children[2]: Text[81,91] value="[4]: hello"
  children[4]: Blockquote[94,121]
    children: Paragraph[96,121]
      children[0]: Text[96,99] value="foo"
      children[1]: Text[99,100] value="\n"
      children[2]: Text[102,105] value="bar"
      children[3]: Text[105,106] value="\n"
      children[4]: Text[106,114] value="[5]: foo"
      children[5]: Text[114,115] value="\n"
      children[6]: Text[117,120] value="bar"
```

## prints {"mode":"beautify"}: code

```
> hello
> [1]: hello

***

> hello
> [2]: hello

* hello

* [3]: hello

* hello
  [4]: hello

> foo
> bar
> [5]: foo
> bar
```

## prints {"mode":"copy"}: code

```
> hello
> [1]: hello

* * *

> hello
[2]: hello


* hello
* [3]: hello


* hello
[4]: hello


> foo
> bar
[5]: foo
> bar

```
