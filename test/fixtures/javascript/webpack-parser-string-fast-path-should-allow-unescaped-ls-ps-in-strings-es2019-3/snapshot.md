## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="a\tb c" end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[8,16] value="a\tb c" raw="\"a\\tb c\""
```

## prints {"mode":"beautify"}: code

```
var x = "a\tb\u2028c";
```

## prints {"mode":"minify"}: code

```
var x="a\tb\u2028c";
```

## parses {"entry":"parse","options":{"ecmaVersion":2018}}: estree

```
throws: Unterminated string constant (1:8)
```

## prints {"mode":"copy"}: code

```
var x = "a\tb c"
```
