## tokenizes: tokens

```
enter:code-fenced[0,44] enter:code-fenced-fence[0,44] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,43] exit:code-fenced-fence-info[3,43] exit:code-fenced-fence[0,44] exit:code-fenced[0,44] error[0,44]:unclosed-code-fence end=44
```

## parses: tree

```
Root[0,44]
  children: Code[0,44] name="&&&&&&&&" lang[3,43]
```

## prints {"mode":"beautify"}: code

````
```&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;
```
````

## prints {"mode":"copy"}: code

````
```&amp;&amp;&amp;&amp;&amp;&amp;&amp;&amp;

````
