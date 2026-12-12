## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,9] ?[10,11] name[12,13] :[14,15] name[16,17] ;[17,18] comment[19,26|21,26|19,21]// end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,5] name="x"
      init: ConditionalExpression[8,17]
        test: Identifier[8,9] name="a"
        consequent: Identifier[12,13] name="b"
        alternate: Identifier[16,17] name="c"
```

## prints {"mode":"beautify"}: code

```
let x = a ? b : c;
```

## prints {"mode":"minify"}: code

```
let x=a?b:c;
```

## prints {"mode":"copy"}: code

```
let x = a ? b : c; // rest
```
