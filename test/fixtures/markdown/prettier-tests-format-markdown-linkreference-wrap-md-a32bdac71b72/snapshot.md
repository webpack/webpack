## tokenizes: tokens

```
enter:paragraph[0,168] enter:chunk-text[0,167] enter:data[0,16] exit:data[0,16] enter:data[16,56] exit:data[16,56] enter:data[56,167] exit:data[56,167] exit:chunk-text[0,167] exit:paragraph[0,168] end=168
```

## parses: tree

```
Root[0,168]
  children: Paragraph[0,168]
    children: Text[0,167] value="This folder has [VHS] tape files to create gifs for the [Widget Showcase]. To run them, install VHS from main (the theme and screenshot commands are not yet released)."
```

## prints {"mode":"beautify"}: code

```
This folder has [VHS] tape files to create gifs for the [Widget Showcase]. To run them, install VHS from main (the theme and screenshot commands are not yet released).
```

## prints {"mode":"copy"}: code

```
This folder has [VHS] tape files to create gifs for the [Widget Showcase]. To run them, install VHS from main (the theme and screenshot commands are not yet released).

```
