## tokenizes: tokens

```
enter:html-flow[0,11] exit:html-flow[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: Html[0,6] value="<?x?>\n"
  children[1]: Paragraph[6,11]
    children: Text[6,10] value="text"
```

## prints {"mode":"beautify"}: code

```
<?x?>

text

```

## prints {"mode":"copy"}: code

```
<?x?>
text

```
