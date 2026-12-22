## tokenizes: tokens

```
enter:code-fenced[0,26] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,22] exit:code-fenced-value[4,22] enter:code-fenced-fence[22,26] enter:code-fenced-fence-sequence[22,25] exit:code-fenced-fence-sequence[22,25] exit:code-fenced-fence[22,26] exit:code-fenced[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:code-fenced[27,54] enter:code-fenced-fence[27,31] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] exit:code-fenced-fence[27,31] enter:code-fenced-value[31,50] exit:code-fenced-value[31,50] enter:code-fenced-fence[50,54] enter:code-fenced-fence-sequence[50,53] exit:code-fenced-fence-sequence[50,53] exit:code-fenced-fence[50,54] exit:code-fenced[27,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: Code[0,26] value="                x\n"
  children[1]: Code[27,54] value="                 x\n"
```

## prints {"mode":"beautify"}: code

````
```
                x
```

```
                 x
```
````

## prints {"mode":"copy"}: code

```
~~~
                x
~~~

~~~
                 x
~~~

```
