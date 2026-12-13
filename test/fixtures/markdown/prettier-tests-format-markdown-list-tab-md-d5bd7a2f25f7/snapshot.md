## tokenizes: tokens

```
enter:list-unordered[0,118] enter:list-item[0,24] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[9,23] enter:data[9,10] exit:data[9,10] enter:link[10,23] enter:label-link[10,17] enter:label-marker[10,11] exit:label-marker[10,11] enter:label-text[11,16] enter:chunk-text[11,16] enter:data[11,16] exit:data[11,16] exit:chunk-text[11,16] exit:label-text[11,16] enter:label-marker[16,17] exit:label-marker[16,17] exit:label-link[10,17] enter:resource[17,23] enter:resource-destination[18,22] exit:resource-destination[18,22] exit:resource[17,23] exit:link[10,23] exit:chunk-text[9,23] exit:list-item[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-item[25,57] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,31] enter:data[27,31] exit:data[27,31] exit:chunk-text[27,31] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:list-unordered[34,57] enter:list-item[34,41] enter:list-item-prefix[35,36] enter:list-item-marker[35,36] exit:list-item-marker[35,36] exit:list-item-prefix[35,36] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] exit:list-item[34,41] enter:list-item[42,49] enter:list-item-prefix[43,44] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[43,44] enter:chunk-text[45,48] enter:data[45,48] exit:data[45,48] exit:chunk-text[45,48] exit:list-item[42,49] enter:list-item[50,57] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] exit:list-item[50,57] exit:list-unordered[34,57] exit:list-item[25,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:list-item[58,74] enter:list-item-prefix[58,59] enter:list-item-marker[58,59] exit:list-item-marker[58,59] exit:list-item-prefix[58,59] enter:chunk-text[60,64] enter:data[60,64] exit:data[60,64] exit:chunk-text[60,64] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:chunk-text[67,73] enter:data[67,73] exit:data[67,73] exit:chunk-text[67,73] exit:list-item[58,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:list-item[75,101] enter:list-item-prefix[75,76] enter:list-item-marker[75,76] exit:list-item-marker[75,76] exit:list-item-prefix[75,76] enter:chunk-text[77,81] enter:data[77,81] exit:data[77,81] exit:chunk-text[77,81] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:chunk-text[84,88] enter:data[84,85] exit:data[84,85] enter:data[85,88] exit:data[85,88] exit:chunk-text[84,88] enter:chunk-text[90,94] enter:data[90,94] exit:data[90,94] exit:chunk-text[90,94] enter:chunk-text[96,100] enter:data[96,97] exit:data[96,97] enter:data[97,100] exit:data[97,100] exit:chunk-text[96,100] exit:list-item[75,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:list-item[102,118] enter:list-item-prefix[102,103] enter:list-item-marker[102,103] exit:list-item-marker[102,103] exit:list-item-prefix[102,103] enter:chunk-text[104,108] enter:data[104,108] exit:data[104,108] exit:chunk-text[104,108] enter:line-ending-blank[109,110] exit:line-ending-blank[109,110] enter:chunk-text[111,117] enter:data[111,112] exit:data[111,112] enter:code-text[112,117] enter:code-text-sequence[112,113] exit:code-text-sequence[112,113] enter:code-text-data[113,116] exit:code-text-data[113,116] enter:code-text-sequence[116,117] exit:code-text-sequence[116,117] exit:code-text[112,117] exit:chunk-text[111,117] exit:list-item[102,118] exit:list-unordered[0,118] end=118
```

## parses: tree

```
Root[0,118]
  children: List[0,118] spread
    children[0]: ListItem[0,24] spread
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="Text"
      children[1]: Paragraph[9,24]
        children: Link[10,23] url[18,22]
          children: Text[11,16] value="title"
    children[1]: ListItem[25,57] spread
      children[0]: Paragraph[27,32]
        children: Text[27,31] value="Text"
      children[1]: List[34,57]
        children[0]: ListItem[34,41]
          children: Paragraph[37,41]
            children: Text[37,40] value="foo"
        children[1]: ListItem[42,49]
          children: Paragraph[45,49]
            children: Text[45,48] value="foo"
        children[2]: ListItem[50,57]
          children: Paragraph[53,57]
            children: Text[53,56] value="bar"
    children[2]: ListItem[58,74] spread
      children[0]: Paragraph[60,65]
        children: Text[60,64] value="Text"
      children[1]: Heading[67,74] value=1
        children: Text[70,73] value="foo"
    children[3]: ListItem[75,101] spread
      children[0]: Paragraph[77,82]
        children: Text[77,81] value="Text"
      children[1]: Code[84,101] value="foo\n"
    children[4]: ListItem[102,118] spread
      children[0]: Paragraph[104,109]
        children: Text[104,108] value="Text"
      children[1]: Paragraph[111,118]
        children: InlineCode[112,117] value="foo"
```

## prints {"mode":"beautify"}: code

````
* Text
  
  [title](link)

* Text
  
  - foo
  - foo
  - bar

* Text
  
  # foo

* Text
  
  ```
  foo
  ```

* Text
  
  `foo`
````

## prints {"mode":"copy"}: code

````
* Text

 	[title](link)

* Text

 	- foo
 	- foo
 	- bar

* Text

 	# foo

* Text

 	```
 	foo
 	```

* Text

 	`foo`

````
