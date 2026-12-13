## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:data[0,21] exit:data[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Paragraph[0,22]
    children[0]: Text[0,4] value="foo "
    children[1]: Html[4,21] value="<?php echo $a; ?>"
```

## prints {"mode":"beautify"}: code

```
foo <?php echo $a; ?>
```

## prints {"mode":"copy"}: code

```
foo <?php echo $a; ?>

```
