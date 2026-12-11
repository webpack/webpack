## tokenizes: tokens

```
enter:code-fenced[0,26] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,6] exit:code-fenced-fence-info[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,22] exit:code-fenced-value[7,22] enter:code-fenced-fence[22,26] enter:code-fenced-fence-sequence[22,25] exit:code-fenced-fence-sequence[22,25] exit:code-fenced-fence[22,26] exit:code-fenced[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:code-fenced[27,67] enter:code-fenced-fence[27,34] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] enter:code-fenced-fence-info[30,33] exit:code-fenced-fence-info[30,33] exit:code-fenced-fence[27,34] enter:code-fenced-value[34,63] exit:code-fenced-value[34,63] enter:code-fenced-fence[63,67] enter:code-fenced-fence-sequence[63,66] exit:code-fenced-fence-sequence[63,66] exit:code-fenced-fence[63,67] exit:code-fenced[27,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Code[0,26] name="jsx" value="<div>foo</div>\n" lang[3,6]
  children[1]: Code[27,67] name="jsx" value="const a = 1;\n<div>foo</div>;\n" lang[30,33]
```

## prints {"mode":"beautify"}: code

````
```jsx
<div>foo</div>
```

```jsx
const a = 1;
<div>foo</div>;
```
````

## prints {"mode":"copy"}: code

````
```jsx
<div>foo</div>
```

```jsx
const a = 1;
<div>foo</div>;
```

````
