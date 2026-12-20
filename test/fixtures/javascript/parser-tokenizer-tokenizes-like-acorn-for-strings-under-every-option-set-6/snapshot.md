## tokenizes: tokens

```
string[0,7|1,6]="a b c" string[8,11|9,10]="d" end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body[0]: ExpressionStatement[0,7] directive="a b c"
    expression: Literal[0,7] value="a b c" raw="'a b c'"
  body[1]: ExpressionStatement[8,11] directive="d"
    expression: Literal[8,11] value="d" raw="'d'"
```

## prints {"mode":"beautify"}: code

```
"a\u2028b\u2029c";
"d";
```

## prints {"mode":"minify"}: code

```
"a\u2028b\u2029c";"d";
```

## prints {"mode":"copy"}: code

```
'a b c'
'd'
```
