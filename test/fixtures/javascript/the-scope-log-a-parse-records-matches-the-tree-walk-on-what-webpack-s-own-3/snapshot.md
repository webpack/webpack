## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,24] name[25,26] =[27,28] num[29,30] ;[30,31] name[32,33] ;[33,34] function[35,43] name[44,45] ([45,46] )[46,47] {[48,49] }[49,50] }[51,52] name[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: SwitchStatement[0,52]
    discriminant: Identifier[8,9] name="x"
    cases: SwitchCase[13,50]
      test: Literal[18,19] value=1 raw="1"
      consequent[0]: VariableDeclaration[21,31] kind="let"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,26] name="y"
          init: Literal[29,30] value=1 raw="1"
      consequent[1]: ExpressionStatement[32,34]
        expression: Identifier[32,33] name="y"
      consequent[2]: FunctionDeclaration[35,50]
        id: Identifier[44,45] name="z"
        body: BlockStatement[48,50]
  body[1]: ExpressionStatement[53,55]
    expression: Identifier[53,54] name="z"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    let y = 1;
    y;
    function z() {}
}
z;
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:let y=1;y;function z(){}}z;
```

## prints {"mode":"copy"}: code

```
switch (x) { case 1: let y = 1; y; function z() {} } z;
```
