## tokenizes: tokens

```
enter:code-fenced[0,28] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,5] exit:code-fenced-fence-info[3,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,24] exit:code-fenced-value[6,24] enter:code-fenced-fence[24,28] enter:code-fenced-fence-sequence[24,27] exit:code-fenced-fence-sequence[24,27] exit:code-fenced-fence[24,28] exit:code-fenced[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:code-indented[29,51] exit:code-indented[29,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,91] enter:chunk-text[52,90] enter:data[52,90] exit:data[52,90] exit:chunk-text[52,90] exit:paragraph[52,91] end=91
```

## parses: tree

```
Root[0,91]
  children[0]: Code[0,28] name="js" value="const value = 42;\n" lang[3,5]
  children[1]: Code[29,51] value="const value = 42;\n" indented
  children[2]: Paragraph[52,91]
    children: Text[52,90] value="Code blocks contain trailing new line."
```

## prints {"mode":"beautify"}: code

````
```js
const value = 42;
```

    const value = 42;

Code blocks contain trailing new line.
````

## prints {"mode":"copy"}: code

````
```js
const value = 42;
```

    const value = 42;

Code blocks contain trailing new line.

````
