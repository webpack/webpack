## tokenizes: tokens

```
var[0,3] [[4,5] ][5,6] =[7,8] name[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: ArrayPattern[4,6]
      init: Identifier[9,10] name="x"
```

## prints {"mode":"beautify"}: code

```
var [] = x;
```

## prints {"mode":"minify"}: code

```
var[]=x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var[]=x;
```

## prints {"mode":"copy"}: code

```
var [] = x;

```
