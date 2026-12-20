## tokenizes: tokens

```
const[8,13] name[14,15] =[16,17] num[18,20]=5 /[21,22] num[23,25] ;[25,26] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: VariableDeclaration[8,26] kind="const"
    declarations: VariableDeclarator[14,25]
      id: Identifier[14,15] name="x"
      init: BinaryExpression[18,25] operator="/"
        left: Literal[18,20] value=5 raw="5."
        right: Literal[23,25] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
const x = 5 / 10;
```

## prints {"mode":"minify"}: code

```
const x=5/10;
```

## prints {"mode":"copy"}: code

```

       const x = 5. / 10;
    
```
