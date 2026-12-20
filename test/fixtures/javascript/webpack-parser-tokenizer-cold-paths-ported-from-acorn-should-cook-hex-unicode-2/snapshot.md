## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,26|9,25]="A\r\b\f\u000b\n\t" end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,26] kind="var"
    declarations: VariableDeclarator[4,26]
      id: Identifier[4,5] name="x"
      init: Literal[8,26] value="A\r\b\f\u000b\n\t" raw="\"\\x41\\r\\b\\f\\v\\n\\t\""
```

## prints {"mode":"beautify"}: code

```
var x = "A\r\b\f\v\n\t";
```

## prints {"mode":"minify"}: code

```
var x="A\r\b\f\v\n\t";
```

## prints {"mode":"copy"}: code

```
var x = "\x41\r\b\f\v\n\t"
```
