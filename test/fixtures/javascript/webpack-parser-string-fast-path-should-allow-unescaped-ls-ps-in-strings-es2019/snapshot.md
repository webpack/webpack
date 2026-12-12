## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,11|9,10]=" " end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: Literal[8,11] value=" " raw="' '"
```

## prints {"mode":"beautify"}: code

```
var x = "\u2028";
```

## prints {"mode":"minify"}: code

```
var x="\u2028";
```

## parses {"entry":"parse","options":{"ecmaVersion":2018}}: estree

```
throws: Unterminated string constant (1:8)
```

## prints {"mode":"copy"}: code

```
var x = ' '
```
