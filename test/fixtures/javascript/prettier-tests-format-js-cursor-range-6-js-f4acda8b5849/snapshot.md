## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,11] name="myVar"
      init: Identifier[14,23] name="aFunction"
```

## prints {"mode":"beautify"}: code

```
const myVar = aFunction;
```

## prints {"mode":"minify"}: code

```
const myVar=aFunction;
```

## prints {"mode":"copy"}: code

```
const myVar = aFunction;

```
