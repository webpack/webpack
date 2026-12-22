## tokenizes: tokens

```
enter:code-fenced[0,31] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,27] exit:code-fenced-value[4,27] enter:code-fenced-fence[27,31] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] exit:code-fenced-fence[27,31] exit:code-fenced[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:code-fenced[32,63] enter:code-fenced-fence[32,36] enter:code-fenced-fence-sequence[32,35] exit:code-fenced-fence-sequence[32,35] exit:code-fenced-fence[32,36] enter:code-fenced-value[36,59] exit:code-fenced-value[36,59] enter:code-fenced-fence[59,63] enter:code-fenced-fence-sequence[59,62] exit:code-fenced-fence-sequence[59,62] exit:code-fenced-fence[59,63] exit:code-fenced[32,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:code-fenced[64,79] enter:code-fenced-fence[64,68] enter:code-fenced-fence-sequence[64,67] exit:code-fenced-fence-sequence[64,67] exit:code-fenced-fence[64,68] enter:code-fenced-value[68,73] exit:code-fenced-value[68,73] enter:code-fenced-fence[73,79] enter:code-fenced-fence-sequence[73,78] exit:code-fenced-fence-sequence[73,78] exit:code-fenced-fence[73,79] exit:code-fenced[64,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,86] enter:chunk-text[80,85] enter:data[80,85] exit:data[80,85] exit:chunk-text[80,85] exit:paragraph[80,86] end=86
```

## parses: tree

````
Root[0,86]
  children[0]: Code[0,31] value="code\n```~~~\nstill code\n"
  children[1]: Code[32,63] value="code\n~~~```\nstill code\n"
  children[2]: Code[64,79] value="code\n"
  children[3]: Paragraph[80,86]
    children: Text[80,85] value="after"
````

## prints {"mode":"beautify"}: code

````
```
code
```~~~
still code
```

```
code
~~~```
still code
```

```
code
```

after
````

## prints {"mode":"copy"}: code

``````
```
code
```~~~
still code
```

~~~
code
~~~```
still code
~~~

```
code
`````

after

``````
