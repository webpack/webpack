## tokenizes: tokens

```
enter:code-fenced[0,13] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,9] exit:code-fenced-value[4,9] enter:code-fenced-fence[9,13] enter:code-fenced-fence-sequence[9,12] exit:code-fenced-fence-sequence[9,12] exit:code-fenced-fence[9,13] exit:code-fenced[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Code[0,13] value="body\n"
```

## prints {"mode":"beautify"}: code

````
```
body
```
````

## prints {"mode":"beautify","visit":{"types":["Code"],"exit":false,"at":[{"type":"Code","do":"setFlag","args":[{"Flag":"indented"},true]}]}}: code

```
    body
```

## prints {"mode":"beautify","visit":{"types":["Code"],"exit":false,"at":[{"type":"Code","do":"setFlag","args":[{"Flag":"indented"},true]}]}}: visits

```
Code[0,13] !setFlag
```

## prints {"mode":"copy"}: code

````
```
body
```

````
