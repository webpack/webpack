## tokenizes: tokens

```
enter:paragraph[0,68] enter:chunk-text[0,67] enter:data[0,67] exit:data[0,67] exit:chunk-text[0,67] exit:paragraph[0,68] enter:line-ending-blank[68,69] exit:line-ending-blank[68,69] enter:list-unordered[69,402] enter:list-item[69,108] enter:list-item-prefix[69,70] enter:list-item-marker[69,70] exit:list-item-marker[69,70] exit:list-item-prefix[69,70] enter:chunk-text[71,84] enter:data[71,84] exit:data[71,84] exit:chunk-text[71,84] enter:chunk-text[87,107] enter:data[87,107] exit:data[87,107] exit:chunk-text[87,107] exit:list-item[69,108] enter:list-item[108,144] enter:list-item-prefix[108,109] enter:list-item-marker[108,109] exit:list-item-marker[108,109] exit:list-item-prefix[108,109] enter:chunk-text[110,120] enter:data[110,120] exit:data[110,120] exit:chunk-text[110,120] enter:chunk-text[123,143] enter:data[123,143] exit:data[123,143] exit:chunk-text[123,143] exit:list-item[108,144] enter:list-item[144,271] enter:list-item-prefix[144,145] enter:list-item-marker[144,145] exit:list-item-marker[144,145] exit:list-item-prefix[144,145] enter:chunk-text[146,154] enter:data[146,154] exit:data[146,154] exit:chunk-text[146,154] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:chunk-text[158,178] enter:data[158,178] exit:data[158,178] exit:chunk-text[158,178] enter:chunk-text[181,201] enter:data[181,201] exit:data[181,201] exit:chunk-text[181,201] enter:chunk-text[204,224] enter:data[204,224] exit:data[204,224] exit:chunk-text[204,224] enter:chunk-text[227,247] enter:data[227,247] exit:data[227,247] exit:chunk-text[227,247] enter:chunk-text[250,270] enter:data[250,270] exit:data[250,270] exit:chunk-text[250,270] exit:list-item[144,271] enter:list-item[271,402] enter:list-item-prefix[271,272] enter:list-item-marker[271,272] exit:list-item-marker[271,272] exit:list-item-prefix[271,272] enter:chunk-text[273,281] enter:data[273,281] exit:data[273,281] exit:chunk-text[273,281] enter:chunk-text[284,305] enter:data[284,305] exit:data[284,305] exit:chunk-text[284,305] enter:chunk-text[308,329] enter:data[308,329] exit:data[308,329] exit:chunk-text[308,329] enter:chunk-text[332,353] enter:data[332,353] exit:data[332,353] exit:chunk-text[332,353] enter:chunk-text[356,377] enter:data[356,377] exit:data[356,377] exit:chunk-text[356,377] enter:chunk-text[380,401] enter:data[380,401] exit:data[380,401] exit:chunk-text[380,401] exit:list-item[271,402] exit:list-unordered[69,402] end=402
```

## parses: tree

```
Root[0,402]
  children[0]: Paragraph[0,68]
    children[0]: Text[0,16] value="| A | table    |"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,34] value="| ------ | ---- |"
    children[3]: Text[34,35] value="\n"
    children[4]: Text[35,51] value="| not   |  in  |"
    children[5]: Text[51,52] value="\n"
    children[6]: Text[52,67] value="| a     | list|"
  children[1]: List[69,402]
    children[0]: ListItem[69,108]
      children[0]: Paragraph[71,85]
        children: Text[71,84] value="A blockquote:"
      children[1]: Blockquote[87,108]
        children: Paragraph[89,108]
          children: Text[89,107] value="inside a list item"
    children[1]: ListItem[108,144]
      children[0]: Paragraph[110,121]
        children: Text[110,120] value="A Heading:"
      children[1]: Heading[123,144] value=1
        children: Text[125,143] value="inside a list item"
    children[2]: ListItem[144,271] spread
      children[0]: Paragraph[146,155]
        children: Text[146,154] value="A table:"
      children[1]: Paragraph[158,271]
        children[0]: Text[158,178] value="| inside | a       |"
        children[1]: Text[178,179] value="\n"
        children[2]: Text[181,201] value="| ------ | ------- |"
        children[3]: Text[201,202] value="\n"
        children[4]: Text[204,224] value="| list   | item    |"
        children[5]: Text[224,225] value="\n"
        children[6]: Text[227,247] value="| with   | leading |"
        children[7]: Text[247,248] value="\n"
        children[8]: Text[250,270] value="| empty  | lines   |"
    children[3]: ListItem[271,402]
      children: Paragraph[273,402]
        children[0]: Text[273,281] value="A table:"
        children[1]: Text[281,282] value="\n"
        children[2]: Text[284,305] value="| inside  | a       |"
        children[3]: Text[305,306] value="\n"
        children[4]: Text[308,329] value="| ------- | ------- |"
        children[5]: Text[329,330] value="\n"
        children[6]: Text[332,353] value="| list    | item    |"
        children[7]: Text[353,354] value="\n"
        children[8]: Text[356,377] value="| without | leading |"
        children[9]: Text[377,378] value="\n"
        children[10]: Text[380,401] value="| empty   | lines   |"
```

## prints {"mode":"beautify"}: code

```
| A | table    |
| ------ | ---- |
| not   |  in  |
| a     | list|

* A blockquote:
  > inside a list item
* A Heading:
  # inside a list item
* A table:
  
  | inside | a       |
  | ------ | ------- |
  | list   | item    |
  | with   | leading |
  | empty  | lines   |
* A table:
  | inside  | a       |
  | ------- | ------- |
  | list    | item    |
  | without | leading |
  | empty   | lines   |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| A | table |
| --- | --- |
| not | in |
| a | list |

* A blockquote:
  > inside a list item
* A Heading:
  # inside a list item
* A table:
  
  | inside | a |
  | --- | --- |
  | list | item |
  | with | leading |
  | empty | lines |
* A table:
  | inside | a |
  | --- | --- |
  | list | item |
  | without | leading |
  | empty | lines |
```

## prints {"mode":"copy"}: code

```
| A | table    |
| ------ | ---- |
| not   |  in  |
| a     | list|

* A blockquote:
  > inside a list item
* A Heading:
  # inside a list item
* A table:

  | inside | a       |
  | ------ | ------- |
  | list   | item    |
  | with   | leading |
  | empty  | lines   |
* A table:
  | inside  | a       |
  | ------- | ------- |
  | list    | item    |
  | without | leading |
  | empty   | lines   |

```
