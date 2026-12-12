## tokenizes: tokens

```
enter:atx-heading[0,18] enter:atx-heading-sequence[0,2] exit:atx-heading-sequence[0,2] enter:atx-heading-text[3,17] enter:chunk-text[3,17] enter:data[3,17] exit:data[3,17] exit:chunk-text[3,17] exit:atx-heading-text[3,17] exit:atx-heading[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:code-fenced[19,73] enter:code-fenced-fence[19,29] enter:code-fenced-fence-sequence[19,22] exit:code-fenced-fence-sequence[19,22] enter:code-fenced-fence-info[22,28] exit:code-fenced-fence-info[22,28] exit:code-fenced-fence[19,29] enter:code-fenced-value[29,69] exit:code-fenced-value[29,69] enter:code-fenced-fence[69,73] enter:code-fenced-fence-sequence[69,72] exit:code-fenced-fence-sequence[69,72] exit:code-fenced-fence[69,73] exit:code-fenced[19,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:atx-heading[74,96] enter:atx-heading-sequence[74,76] exit:atx-heading-sequence[74,76] enter:atx-heading-text[77,95] enter:chunk-text[77,95] enter:data[77,95] exit:data[77,95] exit:chunk-text[77,95] exit:atx-heading-text[77,95] exit:atx-heading[74,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:code-fenced[97,172] enter:code-fenced-fence[97,128] enter:code-fenced-fence-sequence[97,100] exit:code-fenced-fence-sequence[97,100] enter:code-fenced-fence-info[100,127] exit:code-fenced-fence-info[100,127] exit:code-fenced-fence[97,128] enter:code-fenced-value[128,168] exit:code-fenced-value[128,168] enter:code-fenced-fence[168,172] enter:code-fenced-fence-sequence[168,171] exit:code-fenced-fence-sequence[168,171] exit:code-fenced-fence[168,172] exit:code-fenced[97,172] enter:line-ending-blank[172,173] exit:line-ending-blank[172,173] enter:atx-heading[173,246] enter:atx-heading-sequence[173,175] exit:atx-heading-sequence[173,175] enter:atx-heading-text[176,245] enter:chunk-text[176,245] enter:data[176,245] exit:data[176,245] exit:chunk-text[176,245] exit:atx-heading-text[176,245] exit:atx-heading[173,246] enter:line-ending-blank[246,247] exit:line-ending-blank[246,247] enter:code-fenced[247,321] enter:code-fenced-fence[247,277] enter:code-fenced-fence-sequence[247,250] exit:code-fenced-fence-sequence[247,250] enter:code-fenced-fence-info[250,276] exit:code-fenced-fence-info[250,276] exit:code-fenced-fence[247,277] enter:code-fenced-value[277,317] exit:code-fenced-value[277,317] enter:code-fenced-fence[317,321] enter:code-fenced-fence-sequence[317,320] exit:code-fenced-fence-sequence[317,320] exit:code-fenced-fence[317,321] exit:code-fenced[247,321] enter:line-ending-blank[321,322] exit:line-ending-blank[321,322] enter:atx-heading[322,410] enter:atx-heading-sequence[322,324] exit:atx-heading-sequence[322,324] enter:atx-heading-text[325,409] enter:chunk-text[325,409] enter:data[325,409] exit:data[325,409] exit:chunk-text[325,409] exit:atx-heading-text[325,409] exit:atx-heading[322,410] enter:line-ending-blank[410,411] exit:line-ending-blank[410,411] enter:code-fenced[411,495] enter:code-fenced-fence[411,451] enter:code-fenced-fence-sequence[411,414] exit:code-fenced-fence-sequence[411,414] enter:code-fenced-fence-info[414,450] exit:code-fenced-fence-info[414,450] exit:code-fenced-fence[411,451] enter:code-fenced-value[451,491] exit:code-fenced-value[451,491] enter:code-fenced-fence[491,495] enter:code-fenced-fence-sequence[491,494] exit:code-fenced-fence-sequence[491,494] exit:code-fenced-fence[491,495] exit:code-fenced[411,495] end=495
```

## parses: tree

```
Root[0,495]
  children[0]: Heading[0,18] value=2
    children: Text[3,17] value="plain js block"
  children[1]: Code[19,73] name="js" value="console.log    (    \"hello world\"    );\n" lang[22,24]
  children[2]: Heading[74,96] value=2
    children: Text[77,95] value="js block with meta"
  children[3]: Code[97,172] name="js" value="console.log    (    \"hello world\"    );\n" lang[100,102] meta[103,127]
  children[4]: Heading[173,246] value=2
    children: Text[176,245] value="js block with meta but no space (the language should not be detected)"
  children[5]: Code[247,321] name="js{cmd=node" value="console.log    (    \"hello world\"    );\n" lang[250,261] meta[262,276]
  children[6]: Heading[322,410] value=2
    children: Text[325,409] value="js block with meta and extra spaces (only the first set of spaces should be changed)"
  children[7]: Code[411,495] name="js" value="console.log    (    \"hello world\"    );\n" lang[414,416] meta[420,450]
```

## prints {"mode":"beautify"}: code

````
## plain js block

```js
console.log    (    "hello world"    );
```

## js block with meta

```js {cmd=node .line-numbers}
console.log    (    "hello world"    );
```

## js block with meta but no space (the language should not be detected)

```js{cmd=node .line-numbers}
console.log    (    "hello world"    );
```

## js block with meta and extra spaces (only the first set of spaces should be changed)

```js cmd=node    something="a    b"
console.log    (    "hello world"    );
```
````

## prints {"mode":"copy"}: code

````
## plain js block

```js    
console.log    (    "hello world"    );
```

## js block with meta

```js {cmd=node .line-numbers}
console.log    (    "hello world"    );
```

## js block with meta but no space (the language should not be detected)

```js{cmd=node .line-numbers}
console.log    (    "hello world"    );
```

## js block with meta and extra spaces (only the first set of spaces should be changed)

```js    cmd=node    something="a    b"
console.log    (    "hello world"    );
```

````
