## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] import[21,27] ([27,28] string[28,37|29,36]="test.js" )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,18] name="importResult"
      init: ImportExpression[21,38]
        source: Literal[28,37] value="test.js" raw="'test.js'"
```

## prints {"mode":"beautify"}: code

```
const importResult = import("test.js");
```

## prints {"mode":"minify"}: code

```
const importResult=import("test.js");
```

## prints {"mode":"copy"}: code

```
const importResult = import('test.js');

```
