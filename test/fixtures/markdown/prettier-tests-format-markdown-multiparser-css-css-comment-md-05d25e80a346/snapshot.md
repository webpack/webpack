## tokenizes: tokens

```
enter:code-fenced[0,412] enter:code-fenced-fence[0,8] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,7] exit:code-fenced-fence-info[3,7] exit:code-fenced-fence[0,8] enter:code-fenced-value[8,408] exit:code-fenced-value[8,408] enter:code-fenced-fence[408,412] enter:code-fenced-fence-sequence[408,411] exit:code-fenced-fence-sequence[408,411] exit:code-fenced-fence[408,412] exit:code-fenced[0,412] end=412
```

## parses: tree

```
Root[0,412]
  children: Code[0,412] name="pcss" value=".Avatar {\n  /* ... */\n\n  &__image {\n    /* ... */\n\n    @container (width > 100px) {\n      /*\n      Change some styles on the image element when the container is\n      wider than 100px\n      */\n    }\n  }\n\n  @container (aspect-ratio > 3) {\n    /* Change styles on the avatar itself, when the aspect-ratio is grater than 3 */\n  }\n\n  @container (width > 100px) and (height > 100px) {\n    /* ... */\n  }\n}\n" lang[3,7]
```

## prints {"mode":"beautify"}: code

````
```pcss
.Avatar {
  /* ... */

  &__image {
    /* ... */

    @container (width > 100px) {
      /*
      Change some styles on the image element when the container is
      wider than 100px
      */
    }
  }

  @container (aspect-ratio > 3) {
    /* Change styles on the avatar itself, when the aspect-ratio is grater than 3 */
  }

  @container (width > 100px) and (height > 100px) {
    /* ... */
  }
}
```
````

## prints {"mode":"copy"}: code

````
```pcss
.Avatar {
  /* ... */

  &__image {
    /* ... */

    @container (width > 100px) {
      /*
      Change some styles on the image element when the container is
      wider than 100px
      */
    }
  }

  @container (aspect-ratio > 3) {
    /* Change styles on the avatar itself, when the aspect-ratio is grater than 3 */
  }

  @container (width > 100px) and (height > 100px) {
    /* ... */
  }
}
```

````
