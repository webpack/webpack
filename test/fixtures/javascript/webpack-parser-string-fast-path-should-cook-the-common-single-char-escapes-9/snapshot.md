## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]="q\"q" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value="q\"q" raw="\"q\\\"q\""
```

## prints {"mode":"beautify"}: code

```
var x = 'q"q';
```

## prints {"mode":"minify"}: code

```
var x='q"q';
```

## prints {"mode":"copy"}: code

```
var x = "q\"q"
```
