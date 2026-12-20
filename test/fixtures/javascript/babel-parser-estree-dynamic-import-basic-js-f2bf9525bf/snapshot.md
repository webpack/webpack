## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] ([16,17] string[17,20|18,19]="a" )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="a"
      init: ImportExpression[10,21]
        source: Literal[17,20] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
const a = import("a");
```

## prints {"mode":"minify"}: code

```
const a=import("a");
```

## prints {"mode":"copy"}: code

```
const a = import("a");

```
