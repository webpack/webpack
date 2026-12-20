## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] ([16,17] string[17,25|18,24]="./x.js" )[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="p"
      init: ImportExpression[10,26]
        source: Literal[17,25] value="./x.js" raw="'./x.js'"
```

## prints {"mode":"beautify"}: code

```
const p = import("./x.js");
```

## prints {"mode":"minify"}: code

```
const p=import("./x.js");
```

## prints {"mode":"copy"}: code

```
const p = import('./x.js');
```
