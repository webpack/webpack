## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,18]="abc" ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,7] name="abc"
      init: Identifier[10,18] name="abc"
```

## prints {"mode":"beautify"}: code

```
var abc = abc;
```

## prints {"mode":"minify"}: code

```
var abc=abc;
```

## prints {"mode":"copy"}: code

```
var abc = \u0061bc;
```
