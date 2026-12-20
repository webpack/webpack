## tokenizes: tokens

```
enter:code-fenced[0,20] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,16] exit:code-fenced-value[4,16] enter:code-fenced-fence[16,20] enter:code-fenced-fence-sequence[16,19] exit:code-fenced-fence-sequence[16,19] exit:code-fenced-fence[16,20] exit:code-fenced[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Code[0,20] value="hello world\n"
```

## prints {"mode":"beautify"}: code

````
```
hello world
```
````

## prints {"mode":"copy"}: code

````
```
hello world
```

````
