## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,22|9,21]="a\nA\t\\z" end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,5] name="x"
      init: Literal[8,22] value="a\nA\t\\z" raw="\"a\\n\\x41\\t\\\\z\""
```

## prints {"mode":"beautify"}: code

```
var x = "a\nA\t\\z";
```

## prints {"mode":"minify"}: code

```
var x="a\nA\t\\z";
```

## prints {"mode":"copy"}: code

```
var x = "a\n\x41\t\\z"
```
