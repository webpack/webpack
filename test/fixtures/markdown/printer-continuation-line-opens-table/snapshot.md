## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,26] enter:chunk-text[10,25] enter:data[10,25] exit:data[10,25] exit:chunk-text[10,25] exit:paragraph[10,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Paragraph[0,9]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[3,8] value="| - |"
  children[1]: Paragraph[10,26]
    children[0]: Text[10,14] value="||||"
    children[1]: Text[14,15] value="\n"
    children[2]: Text[19,25] value="|-|-|-"
```

## prints {"mode":"beautify"}: code

```
a
| - |

||||
|-|-|-
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a
    | - |

||||
    |-|-|-
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
a
    | - |

||||
    |-|-|-
```

## prints {"mode":"copy"}: code

```
a
	| - |

||||
    |-|-|-

```
