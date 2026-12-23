## tokenizes: tokens

```
enter:list-ordered[0,23] enter:list-item[0,23] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,22] enter:data[3,22] exit:data[3,22] exit:chunk-text[3,22] exit:list-item[0,23] exit:list-ordered[0,23] enter:code-fenced[23,39] enter:code-fenced-fence[23,27] enter:code-fenced-fence-sequence[23,26] exit:code-fenced-fence-sequence[23,26] exit:code-fenced-fence[23,27] enter:code-fenced-value[27,35] exit:code-fenced-value[27,35] enter:code-fenced-fence[35,39] enter:code-fenced-fence-sequence[35,38] exit:code-fenced-fence-sequence[35,38] exit:code-fenced-fence[35,39] exit:code-fenced[23,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:list-ordered[40,57] enter:list-item[40,57] enter:list-item-prefix[40,42] enter:list-item-value[40,41] exit:list-item-value[40,41] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[40,42] enter:chunk-text[43,56] enter:data[43,56] exit:data[43,56] exit:chunk-text[43,56] exit:list-item[40,57] exit:list-ordered[40,57] enter:code-fenced[57,74] enter:code-fenced-fence[57,61] enter:code-fenced-fence-sequence[57,60] exit:code-fenced-fence-sequence[57,60] exit:code-fenced-fence[57,61] enter:code-fenced-value[61,70] exit:code-fenced-value[61,70] enter:code-fenced-fence[70,74] enter:code-fenced-fence-sequence[70,73] exit:code-fenced-fence-sequence[70,73] exit:code-fenced-fence[70,74] exit:code-fenced[57,74] enter:paragraph[74,104] enter:chunk-text[74,103] enter:data[74,103] exit:data[74,103] exit:chunk-text[74,103] exit:paragraph[74,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:list-ordered[105,114] enter:list-item[105,114] enter:list-item-prefix[105,107] enter:list-item-value[105,106] exit:list-item-value[105,106] enter:list-item-marker[106,107] exit:list-item-marker[106,107] exit:list-item-prefix[105,107] enter:chunk-text[108,113] enter:data[108,113] exit:data[108,113] exit:chunk-text[108,113] exit:list-item[105,114] exit:list-ordered[105,114] enter:code-fenced[114,130] enter:code-fenced-fence[114,118] enter:code-fenced-fence-sequence[114,117] exit:code-fenced-fence-sequence[114,117] exit:code-fenced-fence[114,118] enter:code-fenced-value[118,126] exit:code-fenced-value[118,126] enter:code-fenced-fence[126,130] enter:code-fenced-fence-sequence[126,129] exit:code-fenced-fence-sequence[126,129] exit:code-fenced-fence[126,130] exit:code-fenced[114,130] end=130
```

## parses: tree

```
Root[0,130]
  children[0]: List[0,23] value=1 ordered
    children: ListItem[0,23]
      children: Paragraph[3,23]
        children: Text[3,22] value="code with blankline"
  children[1]: Code[23,39] value="if {\n\n}\n"
  children[2]: List[40,57] value=2 ordered
    children: ListItem[40,57]
      children: Paragraph[43,57]
        children: Text[43,56] value="code and text"
  children[3]: Code[57,74] value="if {\n\n\n}\n"
  children[4]: Paragraph[74,104]
    children: Text[74,103] value="text after fenced code block."
  children[5]: List[105,114] value=3 ordered
    children: ListItem[105,114]
      children: Paragraph[108,114]
        children: Text[108,113] value="tilde"
  children[6]: Code[114,130] value="if {\n\n}\n"
```

## prints {"mode":"beautify"}: code

````
1. code with blankline

```
if {

}
```

2. code and text

```
if {


}
```

text after fenced code block.

3. tilde

```
if {

}
```
````

## prints {"mode":"copy"}: code

````
1. code with blankline
```
if {

}
```

2. code and text
```
if {


}
```
text after fenced code block.

3. tilde
~~~
if {

}
~~~

````
